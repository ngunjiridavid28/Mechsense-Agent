/**
 * Core Mechanical Fault Diagnostic Structure
 * Adhering strictly to MechSense Agent 6-Step Control Loop
 */

export interface PossibleFault {
  fault: string;
  probability: number;
}

export interface FinalDiagnosis {
  fault: string;
  confidence: number;
}

export interface Observations {
  machine_type: string;
  visible_facts: string[];
  audio_facts: string[];
}

export interface DiagnosticReport {
  agent: string; // "MechSense Agent"
  observations: Observations;
  system_identified: string;
  possible_faults: PossibleFault[];
  final_diagnosis: FinalDiagnosis;
  repair_steps: string[];
  safety_warning: string;
  
  // UI metadata
  id: string;
  timestamp: string;
  machine_category?: string;
  image_urls?: string[];
  user_symptoms?: string;
  environment_context?: string;
}

export interface DiagnosticRequestPayload {
  machine_category: string;
  user_symptoms: string;
  audio_transcript?: string;
  environment_context: string;
  images: {
    data: string; // base64 string
    mimeType: string;
  }[];
}

export interface SampleCase {
  id: string;
  title: string;
  machineCategory: string;
  industryLocation: string;
  symptoms: string;
  audioDescription: string;
  environment: string;
  imageUrl: string;
  imageMimeType: string;
  precomputedReport: DiagnosticReport;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}

export type ActiveTab = 'diagnose' | 'report' | 'cases' | 'consult';
