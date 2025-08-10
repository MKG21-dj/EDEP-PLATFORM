// User Types
export type UserType = 'anonymous' | 'premium' | 'admin';

export interface User {
  id: string;
  email?: string;
  type: UserType;
  language: string;
  createdAt: Date;
  updatedAt: Date;
}

// Question Types
export type QuestionType = 'radio' | 'checkbox' | 'text' | 'scale' | 'textarea';

export interface Question {
  id: string;
  categoryId: string;
  questionText: string;
  questionType: QuestionType;
  options?: string[];
  required: boolean;
  order: number;
  tags: string[];
  metadata?: Record<string, any>;
}

// Answer Types
export interface Answer {
  id: string;
  userId: string;
  questionId: string;
  value: string | string[] | number;
  timestamp: Date;
}

// Test Types
export type TestType = 'basic' | 'deep' | 'followup';
export type TestStatus = 'not_started' | 'in_progress' | 'completed';

export interface TestSession {
  id: string;
  userId: string;
  testType: TestType;
  status: TestStatus;
  currentQuestion: number;
  totalQuestions: number;
  startedAt: Date;
  completedAt?: Date;
  answers: Answer[];
}

// Analysis Types
export interface AIAnalysis {
  id: string;
  userId: string;
  testSessionId: string;
  analysis: {
    summary: string;
    categories: CategoryAnalysis[];
    recommendations: string[];
    decisionTendency: 'divorce' | 'stay' | 'undecided';
    confidenceScore: number;
  };
  createdAt: Date;
}

export interface CategoryAnalysis {
  categoryName: string;
  score: number;
  insights: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

// Language Types
export type SupportedLanguage = 'tr' | 'en' | 'de' | 'fr' | 'es' | 'ar' | 'ru' | 'nl' | 'it' | 'pt';

export interface Translation {
  [key: string]: string | string[] | Translation;
}
