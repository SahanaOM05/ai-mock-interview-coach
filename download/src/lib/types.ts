export type InterviewSession = {
  id: string;
  date: Date;
  topic: string;
  overallScore: number;
  status: 'Completed' | 'Scheduled';
};

export type Question = {
  id: string;
  text: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
};

export type PerformanceMetric = {
  name: string;
  score: number;
  feedback: string;
};

export type PerformanceTrend = {
  session: string;
  clarity: number;
  pace: number;
  tone: number;
  relevance: number;
}
