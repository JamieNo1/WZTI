export type MbtiDimension = 'EI' | 'SN' | 'TF' | 'JP';

export type MbtiLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export type MbtiType =
  | 'ISTJ'
  | 'ISFJ'
  | 'INFJ'
  | 'INTJ'
  | 'ISTP'
  | 'ISFP'
  | 'INFP'
  | 'INTP'
  | 'ESTP'
  | 'ESFP'
  | 'ENFP'
  | 'ENTP'
  | 'ESTJ'
  | 'ESFJ'
  | 'ENFJ'
  | 'ENTJ';

export type Choice = 'A' | 'B';

export type QuestionId = `q${number}`;

export interface Question {
  id: QuestionId;
  order: number;
  text: string;
  optionA: string;
  optionB: string;
  dimension: MbtiDimension;
  optionALetter: MbtiLetter;
  optionBLetter: MbtiLetter;
}

export interface AnswerRecord {
  questionId: QuestionId;
  choice: Choice;
}

export interface HeroMapping {
  mbti: MbtiType;
  hero: string;
  title: string;
  note?: string;
}

export interface ResultCard {
  mbti: MbtiType;
  hero: string;
  title: string;
  keywords: string[];
  description: string;
  highlightMoment: string;
  weakness: string;
  bestTeammates: string;
  worstTeammates: string;
  shareText: string;
}

export interface ScoreResult {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
}

export interface TestResult {
  mbti: MbtiType;
  hero: string;
  resultCard: ResultCard;
  scores: ScoreResult;
}
