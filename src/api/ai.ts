import { Suggestion } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const transcribeAudio = async (audioChunk: string): Promise<string> => {
  await delay(800);
  const phrases = [
    "I'm looking at the proposal you sent over...",
    "Could you clarify the timeline for delivery?",
    "That sounds reasonable, but what about the budget constraints?",
    "Let me check with my team and get back to you...",
    "Actually, I have a few concerns about the approach...",
  ];
  return phrases[Math.floor(Math.random() * phrases.length)];
};

export const generateSuggestions = async (context: string): Promise<Suggestion[]> => {
  await delay(1200);
  return [
    {
      id: '1',
      text: 'Acknowledge their concern about timeline constraints',
      context: 'When client expresses urgency',
      confidence: 0.92
    },
    {
      id: '2',
      text: 'Propose a phased delivery approach with milestones',
      context: 'Timeline negotiation',
      confidence: 0.88
    },
    {
      id: '3',
      text: 'Ask about their specific technical requirements',
      context: 'Requirements gathering',
      confidence: 0.85
    },
    {
      id: '4',
      text: 'Reference similar successful projects',
      context: 'Building credibility',
      confidence: 0.79
    }
  ];
};

export const generateSummary = async (transcript: string): Promise<{ summary: string; actionItems: string[] }> => {
  await delay(1500);
  return {
    summary: "Discussion covered project scope, timeline concerns, and budget allocation. Client expressed satisfaction with proposed phased approach. Key decisions made on delivery milestones.",
    actionItems: [
      "Send updated proposal by Friday",
      "Schedule technical review meeting",
      "Prepare resource allocation document"
    ]
  };
};

export const analyzeSentiment = async (text: string): Promise<'positive' | 'neutral' | 'negative'> => {
  await delay(600);
  const sentiments: ('positive' | 'neutral' | 'negative')[] = ['positive', 'neutral', 'positive'];
  return sentiments[Math.floor(Math.random() * sentiments.length)];
};