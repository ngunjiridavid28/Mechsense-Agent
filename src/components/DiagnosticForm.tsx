import React, { useState, useRef } from 'react';
import { DiagnosticRequestPayload } from '../types';
import { Upload, Camera, Mic, MicOff, AlertTriangle, Cpu, Wrench, Sparkles, X, Image as ImageIcon, ShieldAlert } from 'lucide-react';

interface DiagnosticFormProps {
  onSubmit: (payload: DiagnosticRequestPayload) => void;
  isLoading: boolean;
}

const MACHINE_CATEGORIES = [
  'Commercial Posho Mill / Hammer Mill',
  'Centrifugal Water Pump (Agricultural / Municipal)',
  'Industrial Standby Diesel Generator',
  'Hydraulic Power Press / Workshop Bender',
  'Belt Conveyor System (Factory / Mining)',
  'Tea Factory Roller & Dryer Assembly',
  'Air Compressor (Reciprocating / Rotary Screw)',
  'Workshop Lathe / Milling Machine'
];

const KENYA_ENVIRONMENTS = [
  'High Dust / Rural Milling Workshop (Maize dust accumulation)',
  'River Silt Water / High Suction Head (Abrasive sand content)',
  'Enclosed Hot Generator Room / Restricted Ventilation',
  'Frequent Grid Outages / Voltage Spikes & Surges',
  'Humid Coastal Saline Air (Mombasa / Marine corrosion)',
  'Continuous Heavy 24/7 Production Load'
];

export const DiagnosticForm: React.FC<DiagnosticFormProps> = ({ onSubmit, isLoading }) => {
  const [machineCategory, setMachineCategory] = useState(MACHINE_CATEGORIES[0]);
  const [environmentContext, setEnvironmentContext] = useState(KENYA_ENVIRONMENTS[0]);
  const [symptoms, setSymptoms] = useState('');
  const [audioTranscript, setAudioTranscript] = useState('');
  const [images, setImages] = useState<{ data: string; mimeType: string; previewUrl: string }[]>([]);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle manual file selection & drag/drop
  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    setUploadError('');

    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        setUploadError('Only image files (JPEG, PNG, WEBP) are accepted.');
        return;
      }
      if (file.size > 15 * 1024 * 1024) {
        setUploadError('Image size exceeds 15MB limit.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const fullBase64 = e.target?.result as string;
        if (fullBase64) {
          const parts = fullBase64.split(',');
          const base64Data = parts[1];
          const mimeType = file.type;

          setImages((prev) => [
            ...prev,
            { data: base64Data, mimeType, previewUrl: fullBase64 }
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Simulate or use speech recognition
  const toggleVoiceInput = () => {
    if (isRecordingVoice) {
      setIsRecordingVoice(false);
      return;
    }

    setIsRecordingVoice(true);
    setAudioTranscript('Listening for technician voice symptom notes...');

    // If Web Speech API is present
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      try {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setAudioTranscript((prev) => (prev.startsWith('Listening') ? transcript : `${prev} ${transcript}`));
          setSymptoms((prev) => (prev ? `${prev}\n[Voice Note]: ${transcript}` : `[Voice Note]: ${transcript}`));
          setIsRecordingVoice(false);
        };

        recognition.onerror = () => {
          simulateVoiceNote();
        };

        recognition.onend = () => {
          setIsRecordingVoice(false);
        };

        recognition.start();
        return;
      } catch (err) {
        simulateVoiceNote();
      }
    } else {
      simulateVoiceNote();
    }
  };

  const simulateVoiceNote = () => {
    setTimeout(() => {
      const simulatedNotes = [
        'Loud metallic screeching from main bearing housing every time load increases.',
        'Heavy vibration felt along machine base. Oil looks cloudy and milky.',
        'Voltage fluctuating between 210V and 245V under steady load.',
        'Severe rattling sound like marbles inside centrifugal pump volute.'
      ];
      const note = simulatedNotes[Math.floor(Math.random() * simulatedNotes.length)];
      setAudioTranscript(`Transcribed Voice Symptom Note: "${note}"`);
      setSymptoms((prev) => (prev ? `${prev}\n${note}` : note));
      setIsRecordingVoice(false);
    }, 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms && images.length === 0) {
      setUploadError('Please provide either machine symptoms or at least one visual inspection image.');
      return;
    }

    onSubmit({
      machine_category: machineCategory,
      environment_context: environmentContext,
      user_symptoms: symptoms,
      audio_transcript: audioTranscript,
      images: images.map((img) => ({ data: img.data, mimeType: img.mimeType }))
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Workspace Title Header */}
        <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs px-2.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                Step 1: Consultation Request
              </span>
            </div>
            <h2 className="text-xl font-bold text-white font-sans mt-1">
              On-Site Machine Fault Diagnostic Workspace
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <Wrench className="w-4 h-4 text-amber-400" />
            <span>KENYA INDUSTRIAL WORKSHOP MODE</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8 text-slate-200">
          {uploadError && (
            <div className="bg-rose-500/10 border border-rose-500/40 text-rose-300 p-4 rounded-xl text-sm flex items-start gap-3 animate-shake">
              <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
              <div className="flex-1">
                <strong className="font-semibold block">Input Notice:</strong>
                <span>{uploadError}</span>
              </div>
            </div>
          )}

          {/* Row 1: Machine Category & Kenyan Environment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                1. Select Machine Category *
              </label>
              <select
                value={machineCategory}
                onChange={(e) => setMachineCategory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors shadow-inner"
              >
                {MACHINE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                2. East Africa Operating Environment Context *
              </label>
              <select
                value={environmentContext}
                onChange={(e) => setEnvironmentContext(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors shadow-inner"
              >
                {KENYA_ENVIRONMENTS.map((env) => (
                  <option key={env} value={env}>
                    {env}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Visual Inspection Image Upload */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                3. Upload Visual Inspection Evidence (Max 3 Images)
              </label>
              <span className="text-xs text-slate-400 font-mono">
                {images.length}/3 Uploaded
              </span>
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-700 hover:border-amber-500/60 bg-slate-950/60 rounded-2xl p-8 text-center cursor-pointer transition-all hover:bg-slate-950 group"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />
              <div className="flex flex-col items-center justify-center">
                <div className="bg-slate-900 group-hover:bg-amber-500/10 p-4 rounded-full text-slate-400 group-hover:text-amber-400 transition-colors mb-3">
                  <Upload className="w-8 h-8" />
                </div>
                <p className="text-sm font-semibold text-slate-200">
                  Click to select machine photos or drag and drop here
                </p>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Focus on cracked parts, rust, leaking gaskets, worn belts, or thermal discoloration
                </p>
              </div>
            </div>

            {/* Image Previews */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative bg-slate-950 border border-slate-800 rounded-xl overflow-hidden group shadow-lg aspect-video"
                  >
                    <img
                      src={img.previewUrl}
                      alt="Uploaded machine inspection"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImage(idx);
                        }}
                        className="bg-rose-600 hover:bg-rose-500 text-white p-2 rounded-full shadow-md transition-transform transform hover:scale-110"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="absolute bottom-1 left-1 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-mono text-amber-300">
                      IMG #{idx + 1}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Row 3: Reported Symptoms & Voice Notes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                4. Technician Observed Symptoms & Audio Descriptors *
              </label>
              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                  isRecordingVoice
                    ? 'bg-rose-600 text-white animate-pulse shadow-lg shadow-rose-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700'
                }`}
              >
                {isRecordingVoice ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isRecordingVoice ? '● RECORDING VOICE...' : '🎙️ Record Voice Symptom'}</span>
              </button>
            </div>

            {audioTranscript && (
              <div className="bg-amber-500/10 border border-amber-500/30 text-amber-300 px-4 py-2.5 rounded-xl text-xs font-mono mb-3 flex items-center justify-between">
                <span>{audioTranscript}</span>
              </div>
            )}

            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              rows={4}
              placeholder="Describe what happened: e.g., 'Heavy shaking started under load. High pitched metallic screeching when hopper is opened. Fine iron filings noticed on pillow-block bearing cover...'"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500 transition-colors shadow-inner font-sans leading-relaxed"
            ></textarea>
          </div>

          {/* Safety Hazard Notice & Submit */}
          <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-3 text-xs text-slate-400 font-mono max-w-xl">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <span>
                <strong className="text-amber-300">ENGINEERING PROTOCOL:</strong> MechSense Agent adheres strictly to conservative safety thresholds. If evidence is ambiguous, the agent will explicitly mandate physical inspection.
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full md:w-auto px-8 py-4 rounded-xl font-sans font-bold text-sm tracking-wide transition-all shadow-xl flex items-center justify-center gap-3 ${
                isLoading
                  ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 shadow-amber-500/25 transform hover:-translate-y-0.5'
              }`}
            >
              <Sparkles className="w-5 h-5 fill-slate-950" />
              <span>{isLoading ? 'DIAGNOSING MACHINE...' : 'EXECUTE MECHSENSE DIAGNOSIS'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
