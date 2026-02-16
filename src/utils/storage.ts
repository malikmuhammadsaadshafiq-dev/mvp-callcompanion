import AsyncStorage from '@react-native-async-storage/async-storage';
import { Call, PrepNote } from '../types';
import { v4 as uuidv4 } from 'uuid';

const CALLS_KEY = '@calls';
const NOTES_KEY = '@notes';
const SEEDED_KEY = '@seeded';

const demoCalls: Call[] = [
  {
    id: uuidv4(),
    title: 'Client: TechCorp Project Discussion',
    date: new Date(Date.now() - 86400000).toISOString(),
    duration: 900,
    transcript: 'Client expressed concerns about Q4 timeline. Discussed phased delivery approach and resource allocation. Agreed on weekly check-ins.',
    summary: 'Successfully negotiated timeline extension by proposing phased delivery. Client satisfied with mitigation strategy.',
    suggestions: ['Propose phased delivery', 'Offer weekly status updates', 'Assign dedicated PM'],
    status: 'completed'
  },
  {
    id: uuidv4(),
    title: 'Interview: Senior Dev Position',
    date: new Date(Date.now() - 172800000).toISOString(),
    duration: 2700,
    transcript: 'Technical screening covering React Native architecture, state management, and system design. Candidate demonstrated strong knowledge.',
    summary: 'Candidate passed technical screening. Recommended for onsite. Strong communication skills noted.',
    suggestions: ['Ask about specific architecture decisions', 'Probe conflict resolution skills', 'Discuss salary expectations'],
    status: 'completed'
  },
  {
    id: uuidv4(),
    title: 'Follow-up: Design Team Sync',
    date: new Date(Date.now() - 259200000).toISOString(),
    duration: 600,
    transcript: 'Reviewed new color palette proposals. Approved cyberpunk theme with neon accents. Discussed accessibility concerns.',
    summary: 'Design direction approved. Action items: update component library with new color tokens.',
    suggestions: ['Confirm contrast ratios', 'Schedule accessibility audit', 'Update style guide'],
    status: 'completed'
  },
  {
    id: uuidv4(),
    title: 'Sales Call: Prospect Alpha',
    date: new Date(Date.now() - 345600000).toISOString(),
    duration: 1800,
    transcript: 'Presented AI transcription features. Prospect interested in enterprise tier. Concerns about data privacy addressed.',
    summary: 'High intent prospect. Requested security documentation. Follow-up scheduled for next Tuesday.',
    suggestions: ['Send SOC2 compliance docs', 'Prepare ROI calculator', 'Schedule technical demo'],
    status: 'completed'
  },
  {
    id: uuidv4(),
    title: 'Support: Enterprise Client Escalation',
    date: new Date(Date.now() - 432000000).toISOString(),
    duration: 1200,
    transcript: 'Critical bug in billing module affecting invoice generation. Escalated to engineering. Provided temporary workaround.',
    summary: 'Issue resolved with hotfix. Client satisfied with response time. Monitoring for 48 hours.',
    suggestions: ['Acknowledge urgency immediately', 'Provide temporary workaround', 'Schedule post-mortem'],
    status: 'completed'
  },
  {
    id: uuidv4(),
    title: 'Networking: Industry Conference Lead',
    date: new Date(Date.now() - 518400000).toISOString(),
    duration: 720,
    transcript: 'Met Sarah from InnovateCo at ReactConf. Discussed potential partnership opportunities in AI space.',
    summary: 'Promising partnership lead. Send case studies by Friday. Schedule technical deep-dive.',
    suggestions: ['Send relevant case studies', 'Connect on LinkedIn', 'Propose coffee chat'],
    status: 'completed'
  },
  {
    id: uuidv4(),
    title: 'Review: Quarterly Performance',
    date: new Date(Date.now() - 604800000).toISOString(),
    duration: 1500,
    transcript: 'Manager feedback session. Highlighted achievements in mobile app redesign. Discussed growth areas in system architecture.',
    summary: 'Exceeded expectations on delivery. Promotion to Senior Engineer recommended.',
    suggestions: ['Prepare achievement list', 'Ask about growth opportunities', 'Discuss compensation adjustment'],
    status: 'completed'
  },
  {
    id: uuidv4(),
    title: 'Onboarding: New Team Member',
    date: new Date(Date.now() - 691200000).toISOString(),
    duration: 2400,
    transcript: 'Walked new hire through codebase architecture, CI/CD pipeline, and team workflows. Answered questions about testing protocols.',
    summary: 'Onboarding completed successfully. New hire ready to pick up first ticket. Check-in scheduled for tomorrow.',
    suggestions: ['Share documentation links', 'Introduce to stakeholders', 'Set up development environment'],
    status: 'completed'
  }
];

const demoNotes: PrepNote[] = [
  {
    id: uuidv4(),
    title: 'Salary Negotiation Prep',
    content: 'Key points: Market rate for Senior Dev is $140-160k. Benefits to emphasize: remote work flexibility, professional development budget. Avoid: mentioning personal financial stress. Anchor high at $155k.',
    tags: ['career', 'negotiation'],
    createdAt: new Date(Date.now() - 100000000).toISOString()
  },
  {
    id: uuidv4(),
    title: 'Product Pitch: AI Feature',
    content: 'Talking points: 40% reduction in call anxiety, real-time transcription accuracy 95%, enterprise-grade security. Objection handling: address privacy concerns with on-device processing option.',
    tags: ['sales', 'product'],
    createdAt: new Date(Date.now() - 200000000).toISOString()
  },
  {
    id: uuidv4(),
    title: 'Difficult Conversation: Deadline Extension',
    content: 'Strategy: Lead with honesty about blockers. Offer solutions: additional resources, scope reduction, overtime. Emphasize quality over speed. Reference previous successful delayed launches.',
    tags: ['management', 'difficult'],
    createdAt: new Date(Date.now() - 300000000).toISOString()
  },
  {
    id: uuidv4(),
    title: 'Client Retention: At-risk Account',
    content: 'Approach: Listen first without defending. Acknowledge service gaps. Propose: dedicated support channel, monthly strategy calls, discount on next quarter. Success metrics to highlight: 99.9% uptime.',
    tags: ['client-success', 'retention'],
    createdAt: new Date(Date.now() - 400000000).toISOString()
  }
];

export const seedData = async () => {
  const seeded = await AsyncStorage.getItem(SEEDED_KEY);
  if (!seeded) {
    await AsyncStorage.setItem(CALLS_KEY, JSON.stringify(demoCalls));
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(demoNotes));
    await AsyncStorage.setItem(SEEDED_KEY, 'true');
  }
};

export const getCalls = async (): Promise<Call[]> => {
  const data = await AsyncStorage.getItem(CALLS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveCall = async (call: Call): Promise<void> => {
  const calls = await getCalls();
  const existing = calls.findIndex(c => c.id === call.id);
  if (existing >= 0) {
    calls[existing] = call;
  } else {
    calls.unshift(call);
  }
  await AsyncStorage.setItem(CALLS_KEY, JSON.stringify(calls));
};

export const deleteCall = async (id: string): Promise<void> => {
  const calls = await getCalls();
  const filtered = calls.filter(c => c.id !== id);
  await AsyncStorage.setItem(CALLS_KEY, JSON.stringify(filtered));
};

export const getNotes = async (): Promise<PrepNote[]> => {
  const data = await AsyncStorage.getItem(NOTES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveNote = async (note: PrepNote): Promise<void> => {
  const notes = await getNotes();
  const existing = notes.findIndex(n => n.id === note.id);
  if (existing >= 0) {
    notes[existing] = note;
  } else {
    notes.unshift(note);
  }
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const deleteNote = async (id: string): Promise<void> => {
  const notes = await getNotes();
  const filtered = notes.filter(n => n.id !== id);
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(filtered));
};