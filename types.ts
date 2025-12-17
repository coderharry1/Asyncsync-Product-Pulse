export interface User {
  id: string;
  name: string;
  avatar: string; // URL to avatar image
  role: 'Engineer' | 'Product Manager' | 'Designer';
}

export type Mood = 'Great' | 'Good' | 'Okay' | 'Struggling';
export type UpdateCategory = 'Dev' | 'Design' | 'Planning' | 'Hotfix' | 'Other';

export interface Comment {
  id: string;
  userId: string;
  text: string;
  timestamp: number;
}

export interface StandupUpdate {
  id: string;
  userId: string;
  date: string; // ISO Date string YYYY-MM-DD
  timestamp: number;
  yesterday: string;
  today: string;
  blockers: string;
  mood: Mood;
  category: UpdateCategory;
  comments: Comment[];
}

export interface TeamSummary {
  summary: string;
  blockersDetected: string[];
  sentiment: 'On Track' | 'At Risk' | 'Delayed';
  generatedAt: number;
}
