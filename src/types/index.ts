export interface User {
  id: string;
  name: string;
  email: string;
  streak: number;
  level: number;
  points: number;
  modelDefaults: {
    flashcards: string;
    qa: string;
  };
  settings: {
    theme: string;
    notifications: boolean;
  };
  createdAt: string;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  subject: string;
  intensity: 'Low' | 'Medium' | 'High';
  estimateMin: number;
  date: string;
  status: 'pending' | 'completed' | 'partial';
  completedAt?: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  difficulty: number;
  nextReview: string;
  interval: number;
  ease: number;
  reviews: number;
}

export interface Deck {
  id: string;
  userId: string;
  title: string;
  source: string;
  cards: Flashcard[];
  stats: {
    totalCards: number;
    masteredCards: number;
    studyTime: number;
  };
  createdAt: string;
}

export interface QA {
  id: string;
  userId: string;
  prompt: string;
  mode: 'Concise' | 'Explain like I\'m 15' | 'Exam-Style Long Answer';
  model: string;
  answer: string;
  savedAt: string;
}

export interface RevisionTopic {
  id: string;
  userId: string;
  title: string;
  subject: string;
  nextDate: string;
  intervalDays: number;
  ease: number;
  history: {
    date: string;
    quality: 'Again' | 'Hard' | 'Good' | 'Easy';
  }[];
}

export interface PointsEvent {
  id: string;
  userId: string;
  type: 'task_complete' | 'revision_session' | 'streak_day' | 'deck_mastery';
  amount: number;
  meta: Record<string, any>;
  createdAt: string;
}

export interface DailyQuote {
  id: string;
  text: string;
  author: string;
  sourceUrl?: string;
  dayKey: string;
}

export const LEVEL_THRESHOLDS = {
  1: 100,    // Bronze
  2: 250,    // Silver
  3: 500,    // Gold
  4: 1500,   // Platinum
  5: 2500,   // Diamond
  6: 3500,   // Obsidian
  7: 4500,   // Titanium
  8: 5500,   // Quantum
  9: 6500,   // Omega
  10: 7500,  // Energon
};

export const LEVEL_NAMES = [
  'Novice', 'Bronze', 'Silver', 'Gold', 'Platinum', 
  'Diamond', 'Obsidian', 'Titanium', 'Quantum', 'Omega', 'Energon'
];

export const SPACED_REPETITION_INTERVALS = [1, 3, 7, 14, 30, 60, 120];