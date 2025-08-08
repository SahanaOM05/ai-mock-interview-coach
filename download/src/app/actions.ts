'use server';

import {
  generateInterviewQuestions,
  type GenerateInterviewQuestionsInput,
  type GenerateInterviewQuestionsOutput,
} from '@/ai/flows/generate-interview-questions';
import {
  analyzeInterview,
  type AnalyzeInterviewInput,
  type AnalyzeInterviewOutput,
} from '@/ai/flows/analyze-interview-performance';
import {
  transcribeAudio,
  type TranscribeAudioInput,
  type TranscribeAudioOutput,
} from '@/ai/flows/transcribe-audio';


export async function generateQuestionsAction(input: GenerateInterviewQuestionsInput): Promise<GenerateInterviewQuestionsOutput> {
  try {
    const result = await generateInterviewQuestions(input);
    return result;
  } catch (error) {
    console.error("Error generating questions:", error);
    throw new Error("Failed to generate interview questions.");
  }
}

export async function analyzeInterviewAction(input: AnalyzeInterviewInput): Promise<AnalyzeInterviewOutput> {
  try {
    const result = await analyzeInterview(input);
    return result;
  } catch (error) {
    console.error("Error analyzing interview:", error);
    throw new Error("Failed to analyze interview performance.");
  }
}

export async function transcribeAudioAction(input: TranscribeAudioInput): Promise<TranscribeAudioOutput> {
    try {
        const result = await transcribeAudio(input);
        return result;
    } catch (error) {
        console.error("Error transcribing audio:", error);
        throw new Error("Failed to transcribe audio.");
    }
}
