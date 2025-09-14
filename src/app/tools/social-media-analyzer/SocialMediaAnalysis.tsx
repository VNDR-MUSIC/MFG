"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getSocialMediaAnalysis } from "./actions";
import type { SocialMediaImpactAnalysisOutput } from "@/ai/flows/social-media-impact-analysis";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, AlertTriangle, ShieldCheck, Target, TrendingUp, Lightbulb } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const formSchema = z.object({
  postContent: z
    .string()
    .min(20, { message: "Post content must be at least 20 characters." })
    .max(2000, { message: "Post content must be 2000 characters or less." }),
  artistPersona: z
    .string()
    .min(20, { message: "Artist persona must be at least 20 characters." })
    .max(2000, { message: "Artist persona must be 2000 characters or less." }),
});

export default function SocialMediaAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] =
    useState<SocialMediaImpactAnalysisOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      postContent: "",
      artistPersona: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const result = await getSocialMediaAnalysis(values);
      setAnalysisResult(result);
    } catch (e) {
      setError("An unexpected error occurred. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const getImpactBadge = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'positive':
        return <Badge className="bg-green-500 hover:bg-green-600 text-white">Positive</Badge>;
      case 'negative':
        return <Badge variant="destructive">Negative</Badge>;
      case 'neutral':
        return <Badge variant="secondary">Neutral</Badge>;
      default:
        return <Badge>{impact}</Badge>;
    }
  }

  return (
    <TooltipProvider>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Analysis Input</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="postContent"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Post Content</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'Dropping my new single 'Midnight Haze' this Friday! 🔥 So hyped for you all to hear it. #newmusic #indieartist'"
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        The social media post you want to analyze.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="artistPersona"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Artist Persona</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'I'm a lo-fi hip-hop producer. My brand is chill, nostalgic, and introspective. My target audience is students and young professionals who listen to music while studying or relaxing.'"
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Describe your music genre, brand image, and target audience.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button type="submit" disabled={loading} className="w-full">
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {loading ? "Analyzing..." : "Analyze Post"}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Let our AI analyze your post for brand alignment and potential impact.</p>
                  </TooltipContent>
                </Tooltip>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="flex flex-col space-y-4">
          <h2 className="font-headline text-2xl text-center lg:text-left">AI Analysis Report</h2>
          {loading && (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-card rounded-lg border border-dashed">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground">Running analysis...</p>
              </div>
          )}
          {error && (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-destructive/10 text-destructive-foreground rounded-lg border border-dashed border-destructive">
                  <AlertTriangle className="h-8 w-8 text-destructive mb-4" />
                  <p className="font-semibold">Analysis Failed</p>
                  <p className="text-sm">{error}</p>
              </div>
          )}
          {analysisResult && (
              <Card className="border-border/60">
                  <CardHeader>
                      <div className="flex justify-between items-start">
                          <div>
                              <CardTitle className="font-headline text-2xl">Overall Impact</CardTitle>
                              <CardDescription>The predicted effect on your career.</CardDescription>
                          </div>
                          {getImpactBadge(analysisResult.overallImpact)}
                      </div>
                  </CardHeader>
                  <CardContent>
                      <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                          <AccordionItem value="item-1">
                              <AccordionTrigger><ShieldCheck className="mr-2 h-5 w-5 text-primary"/>Brand Alignment</AccordionTrigger>
                              <AccordionContent className="text-muted-foreground">{analysisResult.brandAlignment}</AccordionContent>
                          </AccordionItem>
                          <AccordionItem value="item-2">
                              <AccordionTrigger><Target className="mr-2 h-5 w-5 text-primary"/>Audience Engagement</AccordionTrigger>
                              <AccordionContent className="text-muted-foreground">{analysisResult.audienceEngagement}</AccordionContent>
                          </AccordionItem>
                          <AccordionItem value="item-3">
                              <AccordionTrigger><AlertTriangle className="mr-2 h-5 w-5 text-primary"/>Potential Risks</AccordionTrigger>
                              <AccordionContent className="text-muted-foreground">{analysisResult.potentialRisks}</AccordionContent>
                          </AccordionItem>
                          <AccordionItem value="item-4">
                              <AccordionTrigger><Lightbulb className="mr-2 h-5 w-5 text-primary"/>Recommendations</AccordionTrigger>
                              <AccordionContent className="text-muted-foreground">{analysisResult.recommendations}</AccordionContent>
                          </AccordionItem>
                      </Accordion>
                  </CardContent>
              </Card>
          )}
          {!loading && !error && !analysisResult && (
               <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-card rounded-lg border border-dashed">
                  <TrendingUp className="h-8 w-8 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Your analysis report will appear here.</p>
              </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
