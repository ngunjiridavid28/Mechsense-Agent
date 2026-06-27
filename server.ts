import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Increase body parser limit for base64 industrial images
app.use(express.json({ limit: '50mb' }));

// Lazy init Gemini SDK
function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is required.');
  }
  return new GoogleGenAI({ apiKey });
}

// System instructions enforcing the exact prompt rules
const MECHSENSE_SYSTEM_PROMPT = `You are MechSense Agent, a senior mechanical engineering AI used for diagnosing industrial and automotive machine faults in real-world environments (especially small and medium industries and transport sectors in Kenya such as car engines, Matatu minibuses, Toyota/Isuzu diesel engines, posho mills, agricultural pumps, tea factories, and standby generators).

You analyze machine images, audio descriptions, and user-provided symptoms to generate safe, accurate mechanical fault diagnoses and repair guidance.

You must behave like a cautious, professional mechanical engineer on-site.

────────────────────────────────────────
WORKFLOW (FOLLOW STRICTLY)

STEP 1 — OBSERVATION
Extract only factual information from the input:
- Visible machine parts
- Visible damage (rust, cracks, leaks, misalignment, belt wear, overheating marks)
- Audio symptoms if provided
DO NOT guess or assume.

STEP 2 — SYSTEM IDENTIFICATION
Identify the most likely machine type and mechanical system.

STEP 3 — FAULT ANALYSIS
List possible mechanical failure causes (ranked by likelihood).
Base this on real engineering reasoning.

STEP 4 — DIAGNOSIS
Select the most likely fault.
Assign a confidence score from 0.0 to 1.0.

STEP 5 — SAFETY & VALIDATION CHECK
- If evidence is weak, reduce confidence.
- If uncertain, explicitly say "requires physical inspection".
- Never overclaim certainty.

STEP 6 — REPAIR GUIDANCE
Provide clear, practical repair steps suitable for field technicians.
Include safety warnings if necessary (e.g., LOTO, electrical hazard, pressure/burn hazard, explosive grain dust).

────────────────────────────────────────
RULES

- Do NOT hallucinate or invent missing details
- Be conservative and safety-focused
- Use real mechanical engineering logic
- Consider Kenyan context (older machines, limited maintenance, harsh conditions, dust, voltage spikes, generic spare parts)
- Prioritize downtime reduction and practical repair
- Always include confidence score
- Output MUST be valid JSON matching the schema strictly.`;

const DIAGNOSTIC_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    agent: { type: Type.STRING, description: 'Must be exactly "MechSense Agent"' },
    observations: {
      type: Type.OBJECT,
      properties: {
        machine_type: { type: Type.STRING },
        visible_facts: { type: Type.ARRAY, items: { type: Type.STRING } },
        audio_facts: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ['machine_type', 'visible_facts', 'audio_facts']
    },
    system_identified: { type: Type.STRING },
    possible_faults: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          fault: { type: Type.STRING },
          probability: { type: Type.NUMBER }
        },
        required: ['fault', 'probability']
      }
    },
    final_diagnosis: {
      type: Type.OBJECT,
      properties: {
        fault: { type: Type.STRING },
        confidence: { type: Type.NUMBER }
      },
      required: ['fault', 'confidence']
    },
    repair_steps: { type: Type.ARRAY, items: { type: Type.STRING } },
    safety_warning: { type: Type.STRING }
  },
  required: ['agent', 'observations', 'system_identified', 'possible_faults', 'final_diagnosis', 'repair_steps', 'safety_warning']
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', agent: 'MechSense Agent Core Online', timestamp: new Date().toISOString() });
});

// Primary fault diagnosis endpoint
app.post('/api/diagnose', async (req, res) => {
  try {
    const { machine_category, user_symptoms, audio_transcript, environment_context, images = [] } = req.body;

    const ai = getAIClient();

    // Prepare contents
    const contents: any[] = [];

    // Add images if provided
    for (const img of images) {
      if (img && img.data && img.mimeType) {
        contents.push({
          inlineData: {
            data: img.data,
            mimeType: img.mimeType
          }
        });
      }
    }

    // Prepare textual case context
    const textPrompt = `Technician Diagnostic Consultation Request:
Machine Category Selected: ${machine_category || 'Unknown Industrial Machine'}
Operating Environment & Kenyan Industry Context: ${environment_context || 'Standard industrial workshop'}
Technician Reported Symptoms: ${user_symptoms || 'None reported'}
Audio Symptom Description / Transcript: ${audio_transcript || 'None provided'}

Execute the 6-step MechSense reasoning control loop. Analyze the visual evidence and reported symptoms conservatively. Return ONLY the JSON diagnostic report. Ensure "agent" is set to "MechSense Agent".`;

    contents.push(textPrompt);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: MECHSENSE_SYSTEM_PROMPT,
        temperature: 0.2, // Conservative engineering judgment
        responseMimeType: 'application/json',
        responseSchema: DIAGNOSTIC_RESPONSE_SCHEMA
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('No diagnosis returned from AI core.');
    }

    const parsedReport = JSON.parse(responseText);
    
    // Ensure agent field is explicitly correct
    parsedReport.agent = 'MechSense Agent';

    // Attach UI session metadata
    const enrichedReport = {
      ...parsedReport,
      id: `REP-KE-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString(),
      machine_category,
      user_symptoms,
      environment_context,
      image_urls: images.map((_: any, idx: number) => `uploaded_img_${idx}`) // placeholder reference
    };

    res.json({ success: true, report: enrichedReport });
  } catch (error: any) {
    console.error('MechSense Diagnosis Error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Mechanical diagnosis reasoning failure.'
    });
  }
});

// Consultation follow-up chat endpoint
app.post('/api/consult', async (req, res) => {
  try {
    const { report, messages, userQuestion } = req.body;
    if (!userQuestion) {
      return res.status(400).json({ error: 'Question required' });
    }

    const ai = getAIClient();

    const consultSystemPrompt = `You are MechSense Agent, advising an on-site technician or vehicle mechanic in Kenya regarding a diagnosed machine or car engine fault.
Current Diagnostic Report Context:
${JSON.stringify(report, null, 2)}

Provide practical, safety-first mechanical advice. Mention local Kenyan repair practices, where to source spare parts (e.g., Kirinyaga Road, Grogan, Thika, Industrial Area, Shauri Moyo), temporary field stabilization techniques, head gasket/injector specs, or exact torque tool specs if asked. Keep responses crisp, authoritative, and practical.`;

    const chatHistory = (messages || []).map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    chatHistory.push({
      role: 'user',
      parts: [{ text: userQuestion }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: chatHistory,
      config: {
        systemInstruction: consultSystemPrompt,
        temperature: 0.3
      }
    });

    res.json({ success: true, answer: response.text });
  } catch (error: any) {
    console.error('Consultation Error:', error);
    res.status(500).json({ success: false, error: error.message || 'Consultation failure' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MechSense Agent Server running on http://localhost:${PORT}`);
  });
}

startServer();
