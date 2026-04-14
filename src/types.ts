export interface User {
  id: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  position: number;
  avatarUrl: string;
  streak: number;
  completedLessons: string[];
  completedChallenges: {
    challengeId: string;
    score: number;
    accuracy: number;
    completedAt: string;
  }[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  period: string;
  progress: number;
  dateRange?: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  difficulty: 'Fácil' | 'Intermedio' | 'Difícil';
  progress: number;
  questions: Question[];
}

export interface Badge {
  id: string;
  name: string;
  levelRequired: number;
  icon: string;
  description: string;
}
