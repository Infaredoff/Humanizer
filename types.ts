export enum Tone {
  STANDARD = 'Standard',
  CASUAL = 'Casual',
  PROFESSIONAL = 'Professional',
  ACADEMIC = 'Academic',
  CREATIVE = 'Creative',
}

export interface HumanizeRequest {
  text: string;
  tone: Tone;
}

export interface HistoryItem {
  id: string;
  original: string;
  result: string;
  tone: Tone;
  timestamp: number;
}
