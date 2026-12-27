export type UnitId = 'starter' | 'unit1' | 'unit2' | 'unit3' | 'unit4' | 'unit5' | 'unit6' | 'unit7' | 'unit8' | 'unit9' | 'unit10' | 'unit11' | 'unit12' | 'unit13' | 'unit14' | 'unit15';
export type MainSection = 'vocab' | 'collocations' | 'grammar';
export type SubMode = 'learn' | 'practice';
export type VocabGameId = 'match' | 'flip' | 'train' | 'memory';

export interface StudentInfo {
  name: string;
  className: string;
  loggedInAt: string;
}

export interface VocabEntry {
  id: number;
  word: string;
  ipa: string;
  pos: string;
  definitionEn: string;
  meaningVi: string;
  example: string;
  exampleVi: string;
  visualType: 'greeting' | 'number' | 'color' | 'noun';
  visualValue: string;
}

export interface CollocationEntry {
  id: string;
  phrase: string;
  ipa: string;
  category: string;
  definitionEn: string;
  meaningVi: string;
  example: string;
  exampleVi: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: string;
  explanationEn: string;
  explanationVi: string;
  spoken?: string;
}

export interface TrainSentence {
  id: string;
  promptVi: string;
  sentence: string;
  tokens: string[];
}

export interface TaskRecord {
  id: string;
  section: string;
  title: string;
  done: boolean;
  score: number;
  wrong: number;
  bestStreak: number;
  completedAt?: string;
}

export interface SkgState {
  student: StudentInfo | null;
  totalScore: number;
  totalWrong: number;
  currentStreak: number;
  bestStreak: number;
  fastBonusCount: number;
  records: Record<string, TaskRecord>;
}
