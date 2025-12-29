
export enum RiskLevel {
  LOW = 'Low Risk',
  MEDIUM = 'Medium Risk',
  HIGH = 'High Risk'
}

export enum AlertLevel {
  INFO = 'Info',
  WARNING = 'Warning',
  CRITICAL = 'Critical'
}

export interface VitalLog {
  timestamp: string;
  heartRate: number;
  sysBP: number;
  diaBP: number;
  spO2: number;
  respiratoryRate: number;
  temperature: number;
}

export interface ClinicalNote {
  id: string;
  timestamp: string;
  author: string;
  role: 'Doctor' | 'Nurse';
  content: string;
}

export interface PredictionInsight {
  horizon: '6h' | '12h' | '24h';
  score: number;
  level: RiskLevel;
  alert: AlertLevel;
}

export interface AIExplanation {
  contributingVitals: {
    vital: string;
    impact: number; // 0 to 100
    reason: string;
  }[];
  nlpInsights: {
    phrase: string;
    sentiment: string;
    relevance: string;
  }[];
  recommendedActions: string[];
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  ward: string;
  bed: string;
  vitals: VitalLog[];
  notes: ClinicalNote[];
  currentAssessment?: {
    lastUpdated: string;
    predictions: PredictionInsight[];
    explanation: AIExplanation;
  };
}
