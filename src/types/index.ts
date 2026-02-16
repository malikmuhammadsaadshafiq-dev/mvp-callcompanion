export interface Call {
  id: string;
  title: string;
  date: string;
  duration: number;
  transcript: string;
  summary: string;
  suggestions: string[];
  status: 'completed' | 'in-progress';
}

export interface PrepNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
}

export interface Suggestion {
  id: string;
  text: string;
  context: string;
  confidence: number;
}