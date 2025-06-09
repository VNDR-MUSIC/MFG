
'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { summarizeFocusGroupFeedback, type SummarizeFocusGroupFeedbackInput, type SummarizeFocusGroupFeedbackOutput } from '@/ai/flows/summarize-focus-group-feedback';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AiSummaryPage() {
  const [songTitle, setSongTitle] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [summary, setSummary] = useState<SummarizeFocusGroupFeedbackOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSummary(null);

    if (!songTitle.trim() || !feedbackText.trim()) {
        setError("Please provide both a song title and feedback text.");
        setIsLoading(false);
        return;
    }

    try {
      const input: SummarizeFocusGroupFeedbackInput = {
        songTitle,
        feedback: feedbackText,
      };
      const result = await summarizeFocusGroupFeedback(input);
      setSummary(result);
    } catch (err) {
      console.error("Error generating summary:", err);
      setError("Failed to generate summary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-8 w-8" /> AI Feedback Summarizer
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Paste your collected focus group feedback and let our AI provide a concise summary.
          </p>
        </section>

        <Card className="bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-xl">Enter Feedback Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6" id="ai-summary-form">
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
                <Label htmlFor="feedbackText">Focus Group Feedback</Label>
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
                  Generating Summary...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Summary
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
          <Card className="bg-card shadow-xl">
            <CardHeader>
              <CardTitle className="font-headline text-xl">AI Generated Summary</CardTitle>
              <CardDescription>For song: "{songTitle}"</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-invert max-w-none text-foreground whitespace-pre-wrap text-sm">
                <p>{summary.summary}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
