
export type Mood = 'Stressed' | 'Anxious' | 'Overwhelmed' | 'Tired' | 'Sad' | 'Okay';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export interface KainConfig {
  name: string;
  persona: string;
}

export interface EmotionAnalysis {
  main_moods: string[];
  valence: number;
  energy: number;
  summary: string;
}

export interface FlowSuggestion {
  main_task: string;
  micro_task: string;
  mood_fix: string;
  why: string;
}
