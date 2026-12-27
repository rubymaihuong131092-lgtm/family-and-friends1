export type AppTab = 'home' | 'dictionary' | 'phonics' | 'progress';

export type ActivityId = 'flashcards' | 'quiz' | 'match' | 'phonics' | 'sentence';

export type SpeechAccent = 'en-GB' | 'en-US';

export type UnitColorTheme = 'sky' | 'amber' | 'emerald' | 'rose' | 'indigo' | 'teal';

export interface VocabWord {
  id: string;
  word: string;
  vietnamese: string;
  phonetic: string;
  emoji: string;
  example: string;
  exampleVi: string;
  category: string;
}

export interface PhonicsItem {
  id: string;
  symbol: string;
  label: string;
  soundHint: string;
  soundPrompt: string;
  exampleWord: string;
  exampleVi: string;
  emoji: string;
  extraWords: string[];
}

export interface SentencePrompt {
  id: string;
  vietnamese: string;
  english: string;
  hint?: string;
}

export interface UnitGrammar {
  title: string;
  patterns: string[];
  noteVi: string;
}

export interface UnitData {
  id: string;
  unitNumber: number; // 0 for Starter, 1-15 for Units
  code: string; // "Starter", "Unit 1", ...
  title: string;
  titleVi: string;
  topic: string;
  theme: UnitColorTheme;
  bannerImage: string;
  coverEmoji: string;
  grammar: UnitGrammar;
  vocabulary: VocabWord[];
  phonicsTitle: string;
  phonicsItems: PhonicsItem[];
  sentences: SentencePrompt[];
}

export interface UnitProgress {
  flashcards?: number; // 0-3 stars
  quiz?: number;
  match?: number;
  phonics?: number;
  sentence?: number;
}

export interface ProgressState {
  units: Record<string, UnitProgress>;
  masteredWords: string[];
  lastUnitId: string;
  soundEnabled: boolean;
  accent: SpeechAccent;
  streakDays: number;
  lastActiveDate: string;
}

export interface StickerBadge {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlocked: boolean;
  progressText: string;
}
