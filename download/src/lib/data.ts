import { type InterviewSession, type Question, type PerformanceTrend } from '@/lib/types';

export const mockSessions: InterviewSession[] = [
  {
    id: '1',
    date: new Date('2024-07-20T10:00:00Z'),
    topic: 'Frontend Developer Role',
    overallScore: 85,
    status: 'Completed',
  },
  {
    id: '2',
    date: new Date('2024-07-22T14:00:00Z'),
    topic: 'Product Manager Interview',
    overallScore: 92,
    status: 'Completed',
  },
  {
    id: '3',
    date: new Date('2024-08-01T09:00:00Z'),
    topic: 'Backend Engineer Mock',
    overallScore: 0,
    status: 'Scheduled',
  },
    {
    id: '4',
    date: new Date('2024-08-05T11:00:00Z'),
    topic: 'UX/UI Designer Practice',
    overallScore: 0,
    status: 'Scheduled',
  },
];

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    text: 'Tell me about a challenging project you worked on.',
    category: 'Behavioral',
    difficulty: 'Medium',
  },
  {
    id: 'q2',
    text: 'Explain the difference between `let`, `const`, and `var` in JavaScript.',
    category: 'Technical',
    difficulty: 'Easy',
  },
  {
    id: 'q3',
    text: 'How would you design a scalable microservices architecture?',
    category: 'System Design',
    difficulty: 'Hard',
  },
  {
    id: 'q4',
    text: 'Describe a time you had a conflict with a team member and how you resolved it.',
    category: 'Behavioral',
    difficulty: 'Medium',
  },
];

export const performanceTrends: PerformanceTrend[] = [
  { session: "Jun 1", clarity: 60, pace: 70, tone: 75, relevance: 65 },
  { session: "Jun 8", clarity: 65, pace: 72, tone: 80, relevance: 70 },
  { session: "Jun 15", clarity: 75, pace: 75, tone: 82, relevance: 78 },
  { session: "Jun 22", clarity: 78, pace: 80, tone: 85, relevance: 82 },
  { session: "Jun 29", clarity: 85, pace: 82, tone: 88, relevance: 88 },
];
