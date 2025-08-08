'use server';

/**
 * @fileOverview A flow to analyze the user's mock interview performance and provide feedback.
 *
 * - analyzeInterview - Analyzes the interview and provides feedback.
 * - AnalyzeInterviewInput - The input type for the analyzeInterview function.
 * - AnalyzeInterviewOutput - The return type for the analyzeInterview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeInterviewInputSchema = z.object({
  transcript: z
    .string()
    .describe('The transcript of the mock interview.'),
  question: z.string().describe('The question that was asked.'),
  jobDescription: z.string().describe('The job description for the role.'),
});
export type AnalyzeInterviewInput = z.infer<typeof AnalyzeInterviewInputSchema>;

const AnalyzeInterviewOutputSchema = z.object({
  clarity: z.string().describe('Feedback on the clarity of the response.'),
  pace: z.string().describe('Feedback on the pace of the response.'),
  tone: z.string().describe('Feedback on the tone of the response.'),
  contentRelevance: z
    .string()
    .describe('Feedback on the relevance of the content to the question and job description.'),
  overallFeedback: z.string().describe('Overall feedback on the interview performance.'),
});
export type AnalyzeInterviewOutput = z.infer<typeof AnalyzeInterviewOutputSchema>;

export async function analyzeInterview(input: AnalyzeInterviewInput): Promise<AnalyzeInterviewOutput> {
  return analyzeInterviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeInterviewPrompt',
  input: {schema: AnalyzeInterviewInputSchema},
  output: {schema: AnalyzeInterviewOutputSchema},
  prompt: `You are an AI interview coach. Analyze the following mock interview transcript and provide feedback to the candidate.

Question: {{{question}}}

Transcript: {{{transcript}}}

Job Description: {{{jobDescription}}}

Provide feedback on the following aspects:

*   Clarity: How clear and easy to understand was the response?
*   Pace: Was the pace of the response appropriate? Too fast or too slow?
*   Tone: Was the tone professional and engaging?
*   Content Relevance: How relevant was the content to the question and the job description?

Provide an overall feedback summary, highlighting the candidate's strengths and weaknesses.

Format your response as a JSON object with the following keys: clarity, pace, tone, contentRelevance, overallFeedback.
`,
});

const analyzeInterviewFlow = ai.defineFlow(
  {
    name: 'analyzeInterviewFlow',
    inputSchema: AnalyzeInterviewInputSchema,
    outputSchema: AnalyzeInterviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
