
'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2, ThumbsUp, ThumbsDown, BarChart2 } from 'lucide-react';
import { summarizeFocusGroupFeedback, type SummarizeFocusGroupFeedbackInput, type SummarizeFocusGroupFeedbackOutput } from '@/ai/flows/summarize-focus-group-feedback';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export default function AiSummaryPage() {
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
        setError("Please provide a song title, artist name, and feedback text.");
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
      setError("Failed to generate summary. The AI model might be temporarily unavailable. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-8 w-8 text-accent" /> AI Feedback Summarizer
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Paste your collected focus group feedback and let our AI provide a structured, actionable analysis.
          </p>
        </section>

        <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20">
          <CardHeader>
            <CardTitle className="font-headline text-xl">Enter Feedback Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6" id="ai-summary-form">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <Label htmlFor="songTitle">Song Title</Label>
                  <Input
                    id="songTitle"
                    type="text"
                    placeholder="e.g., My Latest Hit"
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
                    placeholder="e.g., The Band"
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="feedbackText">Focus Group Feedback</Label>
                <Textarea
                  id="feedbackText"
                  placeholder="Paste all listener feedback here, with each entry separated..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  required
                  rows={10}
                  disabled={isLoading}
                />
              </div>
            </form>
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              form="ai-summary-form"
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
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate AI Analysis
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
              <CardTitle className="font-headline text-xl">AI Generated Analysis</CardTitle>
              <CardDescription>For song: "{songTitle}" by "{artistName}"</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div>
                  <h3 className="font-semibold text-lg text-primary">{summary.finalVerdict}</h3>
                  <div className="flex items-center gap-3 mt-2">
                      <Progress value={summary.sentimentScore * 10} className="w-full h-3" />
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
  );
}
