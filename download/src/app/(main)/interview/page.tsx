'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  analyzeInterviewAction,
  generateQuestionsAction,
  transcribeAudioAction,
} from '@/app/actions';
import { type AnalyzeInterviewOutput } from '@/ai/flows/analyze-interview-performance';
import {
  Loader2,
  Mic,
  Sparkles,
  ThumbsUp,
  Wind,
  Zap,
  MicOff,
  Square,
} from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

type Stage = 'setup' | 'interview' | 'analysis' | 'results';

const setupSchema = z.object({
  jobRole: z.string().min(1, 'Job role is required'),
  industry: z.string().min(1, 'Industry is required'),
  experienceLevel: z.string().min(1, 'Experience level is required'),
});
type SetupFormValues = z.infer<typeof setupSchema>;

export default function InterviewPage() {
  const [stage, setStage] = useState<Stage>('setup');
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeInterviewOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [hasMicPermission, setHasMicPermission] = useState<boolean | null>(null);
  const [transcript, setTranscript] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const { toast } = useToast();

  const form = useForm<SetupFormValues>({
    resolver: zodResolver(setupSchema),
  });

  useEffect(() => {
    if (stage === 'interview') {
      getMicPermission();
    }
  }, [stage]);

  useEffect(() => {
    if (stage === 'interview' && hasMicPermission) {
      startRecording();
    }
  }, [currentQuestionIndex, hasMicPermission, stage]);

  const getMicPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasMicPermission(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      setHasMicPermission(false);
      toast({
        variant: 'destructive',
        title: 'Microphone Access Denied',
        description: 'Please enable microphone permissions in your browser settings.',
      });
    }
  };

  const startRecording = async () => {
    if (isRecording) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          setIsTranscribing(true);
          try {
            const { text } = await transcribeAudioAction({ audioDataUri: base64Audio });
            setTranscript(text);
          } catch (error) {
            toast({
              variant: 'destructive',
              title: 'Transcription Failed',
              description: 'Could not transcribe your audio. Please try again.',
            });
          } finally {
            setIsTranscribing(false);
          }
        };
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setTranscript(''); // Clear previous transcript
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Recording Error',
        description: 'Could not start recording.',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
       // Stop all media tracks
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };


  const handleStartInterview: SubmitHandler<SetupFormValues> = async (data) => {
    setIsLoading(true);
    try {
      const { questions } = await generateQuestionsAction(data);
      if (questions && questions.length > 0) {
        setQuestions(questions);
        setStage('interview');
      } else {
        toast({
          title: 'Error',
          description: 'Could not generate questions. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: (error as Error).message,
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };

  const handleNextQuestion = () => {
    stopRecording();
    const newAnswers = [...answers, transcript];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Last question answered, move to analysis
      handleFinishAndAnalyze(newAnswers);
    }
  }

  const handleFinishAndAnalyze = async (finalAnswers: string[]) => {
    setStage('analysis');
    try {
      setIsLoading(true);
      const transcriptText = questions
        .map((q, i) => `Q: ${q}\nA: ${finalAnswers[i] || ''}`)
        .join('\n\n');
      const result = await analyzeInterviewAction({
        transcript: transcriptText,
        question: 'Overall Interview Performance',
        jobDescription: `Role: ${form.getValues('jobRole')}, Industry: ${form.getValues(
          'industry'
        )}, Experience: ${form.getValues('experienceLevel')}`,
      });
      setAnalysisResult(result);
      setStage('results');
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to analyze interview.', variant: 'destructive' });
      setStage('interview'); // Go back to last question if analysis fails
    } finally {
      setIsLoading(false);
    }
  };

  const resetInterview = () => {
    stopRecording();
    setStage('setup');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setAnalysisResult(null);
    setHasMicPermission(null);
    form.reset();
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      {stage === 'setup' && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Mock Interview Setup</CardTitle>
            <CardDescription>
              Tell us about the role you're practicing for.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleStartInterview)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="jobRole"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Role</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="e.g., Software Engineer" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Software Engineer">
                              Software Engineer
                            </SelectItem>
                            <SelectItem value="Product Manager">
                              Product Manager
                            </SelectItem>
                            <SelectItem value="UX Designer">
                              UX Designer
                            </SelectItem>
                            <SelectItem value="Data Scientist">
                              Data Scientist
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="industry"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Industry</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="e.g., Technology" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Technology">
                              Technology
                            </SelectItem>
                            <SelectItem value="Finance">Finance</SelectItem>
                            <SelectItem value="Healthcare">
                              Healthcare
                            </SelectItem>
                            <SelectItem value="Retail">Retail</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="experienceLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Experience Level</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="e.g., Mid-Level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Entry-Level">
                              Entry-Level
                            </SelectItem>
                            <SelectItem value="Mid-Level">Mid-Level</SelectItem>
                            <SelectItem value="Senior">Senior</SelectItem>
                            <SelectItem value="Lead/Manager">
                              Lead/Manager
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    'Start Interview'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}

      {stage === 'interview' && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              Question {currentQuestionIndex + 1} of {questions.length}
            </CardTitle>
            <CardDescription className="text-lg pt-2">
              {questions[currentQuestionIndex]}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {hasMicPermission === false && (
              <Alert variant="destructive" className="mb-4">
                <AlertTitle>Microphone Access Required</AlertTitle>
                <AlertDescription>
                  Please allow microphone access to record your answer. You may
                  need to change permissions in your browser settings and
                  restart the interview.
                </AlertDescription>
              </Alert>
            )}
             <div className="flex items-center justify-center gap-4 text-muted-foreground my-4 p-4 border rounded-lg">
              {isRecording ? (
                <>
                  <Mic className="text-red-500 animate-pulse" />
                  <p>Recording in progress...</p>
                </>
              ) : (
                 <>
                  <MicOff className="text-muted-foreground" />
                  <p>Recording stopped.</p>
                </>
              )}
            </div>
             <div className="space-y-4">
              <Textarea
                name="answer"
                placeholder={isTranscribing ? "Transcribing your answer..." : "Your transcribed answer will appear here..."}
                rows={8}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                readOnly={isTranscribing}
              />
               <div className="flex gap-2">
                 {isRecording && <Button onClick={stopRecording} variant="destructive" className="w-full"><Square className="mr-2"/>Stop Recording</Button>}
                <Button onClick={handleNextQuestion} className="w-full" disabled={isRecording || isTranscribing}>
                  {isTranscribing && <Loader2 className="animate-spin mr-2" />}
                  {currentQuestionIndex < questions.length - 1
                    ? 'Next Question'
                    : 'Finish & Analyze'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {(stage === 'analysis' || stage === 'results') && (
        <div className="text-center">
          {isLoading && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Analyzing your performance...
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center space-y-4 p-8">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">
                  Our AI is reviewing your answers. Hold tight!
                </p>
              </CardContent>
            </Card>
          )}
          {stage === 'results' && analysisResult && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-3xl">
                  Interview Analysis Complete
                </CardTitle>
                <CardDescription>
                  Here's the feedback on your performance.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-left">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="text-primary" /> Overall Feedback
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{analysisResult.overallFeedback}</p>
                  </CardContent>
                </Card>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ThumbsUp className="text-primary" />
                        Clarity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{analysisResult.clarity}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Wind className="text-primary" />
                        Pace
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{analysisResult.pace}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Mic className="text-primary" />
                        Tone
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{analysisResult.tone}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="text-primary" />
                        Content Relevance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{analysisResult.contentRelevance}</p>
                    </CardContent>
                  </Card>
                </div>

                <Button onClick={resetInterview} className="w-full">
                  Start a New Interview
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
