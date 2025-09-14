
'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ThumbsUp, ThumbsDown, BarChart2, Info, Lightbulb, HelpCircle, AlertTriangle } from 'lucide-react';
import { summarizeFocusGroupFeedback, type SummarizeFocusGroupFeedbackInput, type SummarizeFocusGroupFeedbackOutput } from '@/ai/flows/summarize-focus-group-feedback';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

const howToSteps = [
    {
        step: 1,
        title: "Enter Song Details",
        description: "Provide the song title and artist name for context."
    },
    {
        step: 2,
        title: "Paste Raw Feedback",
        description: "Copy and paste all the comments from your listeners into the feedback text box."
    },
    {
        step: 3,
        title: "Generate Analysis",
        description: "Our system will read, understand, and structure all the feedback for you in seconds."
    }
];

export default function FeedbackAnalysisPage() {
  const { currentUser, loading: authLoading } = useAuth();
  const [songTitle, setSongTitle] = useState('');
  const [artistName, setArtistName] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [summary, setSummary] = useState<SummarizeFocusGroupFeedbackOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSummary(null);

    if (!songTitle.trim() || !artistName.trim() || !feedbackText.trim()) {
        setError("Please fill out all fields: Song Title, Artist Name, and Feedback.");
        setIsLoading(false);
        return;
    }

    try {
      const input: SummarizeFocusGroupFeedbackInput = {
        songTitle,
        artistName,
        feedback: feedbackText,
      };
      const result = await summarizeFocusGroupFeedback(input);
      setSummary(result);
    } catch (err) {
      console.error("Error generating summary:", err);
      setError("Failed to generate summary. The analysis model might be temporarily unavailable or the input was invalid. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!currentUser) {
    return (
      <AppLayout>
        <div className="text-center py-10">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h1 className="font-headline text-xl font-bold text-destructive mb-3">Access Denied</h1>
          <p className="text-muted-foreground mb-6 text-sm">You must be logged in to access the Feedback Analysis Engine.</p>
          <Button asChild><Link href="/login">Login</Link></Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <TooltipProvider>
      <AppLayout>
        <div className="max-w-4xl mx-auto space-y-8">
          <section className="text-center">
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
              <BarChart2 className="h-8 w-8 text-accent" /> Feedback Analysis Engine
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Don't drown in comments. Turn raw listener feedback into your greatest advantage. This tool reads every word, identifies the key trends, and delivers a clear, actionable report so you can focus on what matters: making a hit record.
            </p>
          </section>

          <Card className="bg-card/80">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent"/>How to Use</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
                {howToSteps.map(step => (
                     <div key={step.step} className="flex items-start gap-4">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">{step.step}</div>
                        <div>
                            <h4 className="font-semibold">{step.title}</h4>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
          </Card>

          <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Enter Feedback Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6" id="feedback-analysis-form">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <Label htmlFor="songTitle">Song Title</Label>
                    <Input
                      id="songTitle"
                      type="text"
                      placeholder="e.g., Midnight Drive"
                      value={songTitle}
                      onChange={(e) => setSongTitle(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                   <div className="space-y-1.5">
                    <Label htmlFor="artistName">Artist Name</Label>
                    <Input
                      id="artistName"
                      type="text"
                      placeholder="e.g., The Night Owls"
                      value={artistName}
                      onChange={(e) => setArtistName(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="feedbackText" className="flex items-center gap-2">
                    Focus Group Feedback
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help"/>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="max-w-xs text-sm">Paste all comments here. For best results, separate each listener's feedback with a new line or a separator like '---'.</p>
                        </TooltipContent>
                    </Tooltip>
                  </Label>
                  <Textarea
                    id="feedbackText"
                    placeholder="Paste all listener feedback here..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    required
                    rows={10}
                    disabled={isLoading}
                  />
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col items-stretch gap-4">
               <Alert variant="default" className="bg-card border-input">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Info className="h-4 w-4 text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="max-w-xs">This feature uses a powerful AI model which may sometimes produce unexpected or inaccurate information. Always verify with the original comments.</p>
                        </TooltipContent>
                    </Tooltip>
                    <AlertDescription className="text-xs text-muted-foreground">
                        <b>Advanced Feature:</b> The analysis is generated by a powerful language model and may not always be perfect. Always cross-reference with the original comments.
                    </AlertDescription>
                </Alert>
              <Button
                type="submit"
                form="feedback-analysis-form"
                className="w-full text-base py-3"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Analysis...
                  </>
                ) : (
                  <>
                    <BarChart2 className="mr-2 h-5 w-5" />
                    Generate Analysis
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>

          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {summary && (
            <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Generated Analysis</CardTitle>
                <CardDescription>For song: "{songTitle}" by "{artistName}"</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div>
                    <h3 className="font-semibold text-lg text-primary">{summary.finalVerdict}</h3>
                     <div className="flex items-center gap-3 mt-2">
                      <Tooltip>
                          <TooltipTrigger className="w-full">
                            <Progress value={summary.sentimentScore * 10} className="w-full h-3" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="text-sm">This score (out of 10) reflects the overall positive vs. negative sentiment detected in the feedback.</p>
                          </TooltipContent>
                      </Tooltip>
                      <span className="font-bold text-lg">{summary.sentimentScore.toFixed(1)}<span className="text-sm text-muted-foreground">/10</span></span>
                  </div>
                </div>
                <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><BarChart2 className="text-accent"/>Overall Summary</h4>
                    <p className="text-sm text-muted-foreground prose prose-invert max-w-none">{summary.overallSummary}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><ThumbsUp className="text-green-500"/>Positive Themes</h4>
                        <div className="flex flex-wrap gap-2">
                            {summary.positiveThemes.map((theme, i) => <Badge key={i} variant="secondary" className="bg-green-900/50 text-green-300 border-green-500/30">{theme}</Badge>)}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><ThumbsDown className="text-amber-500"/>Constructive Themes</h4>
                          <div className="flex flex-wrap gap-2">
                            {summary.constructiveThemes.map((theme, i) => <Badge key={i} variant="secondary" className="bg-amber-900/50 text-amber-300 border-amber-500/30">{theme}</Badge>)}
                        </div>
                    </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </AppLayout>
    </TooltipProvider>
  );
}
