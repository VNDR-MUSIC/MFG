"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getContractAnalysis } from "./actions";
import type { ContractAnalysisOutput } from "@/ai/flows/contract-analysis";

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
import { Loader2, AlertTriangle, FileText, Sparkles, Milestone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const formSchema = z.object({
  contractText: z
    .string()
    .min(100, { message: "Contract text must be at least 100 characters." })
    .max(20000, { message: "Contract text must be 20,000 characters or less." }),
});

export default function ContractAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] =
    useState<ContractAnalysisOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contractText: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const result = await getContractAnalysis(values);
      setAnalysisResult(result);
    } catch (e) {
      setError("An unexpected error occurred. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <TooltipProvider>
      <div className="flex flex-col space-y-4">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Analyze Your Contract</CardTitle>
            <CardDescription>
              Paste the full text of your contract below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="contractText"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your contract here..."
                          className="min-h-[250px] font-code text-xs"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormDescription>
                  This analysis is for informational purposes and not a substitute for real legal advice.
                </FormDescription>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button type="submit" disabled={loading} className="w-full">
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {loading ? "Analyzing..." : "Analyze Contract"}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Let our AI analyze your contract for risks and simplify key terms.</p>
                  </TooltipContent>
                </Tooltip>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="flex flex-col space-y-4">
          {loading && (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-card rounded-lg border border-dashed">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground">Reading the fine print...</p>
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
              <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">AI Analysis Report</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold flex items-center gap-2 mb-2"><Milestone /> Summary</h3>
                        <p className="text-muted-foreground text-sm">{analysisResult.summary}</p>
                    </div>

                    <div>
                        <h3 className="font-semibold flex items-center gap-2 mb-2"><AlertTriangle className="text-destructive"/> Potential Risks</h3>
                        <Accordion type="single" collapsible className="w-full">
                          {analysisResult.potentialRisks.map((risk, index) => (
                             <AccordionItem value={`risk-${index}`} key={index}>
                               <AccordionTrigger className="text-left text-sm">
                                 <p className="line-clamp-1">{risk.clause}</p>
                               </AccordionTrigger>
                               <AccordionContent>
                                 <div className="space-y-4">
                                    <h4 className="font-semibold text-destructive">Risk Explanation</h4>
                                    <p className="text-muted-foreground text-sm">{risk.risk}</p>
                                    <h4 className="font-semibold text-primary">Suggestion</h4>
                                    <p className="text-muted-foreground text-sm">{risk.suggestion}</p>
                                 </div>
                               </AccordionContent>
                             </AccordionItem>
                          ))}
                        </Accordion>
                    </div>
                
                     <div>
                        <h3 className="font-semibold flex items-center gap-2 mb-2"><Sparkles /> Key Terms Explained</h3>
                         <Accordion type="single" collapsible className="w-full">
                          {analysisResult.keyTerms.map((term, index) => (
                             <AccordionItem value={`term-${index}`} key={index}>
                               <AccordionTrigger className="text-sm">{term.term}</AccordionTrigger>
                               <AccordionContent className="text-muted-foreground text-sm">{term.explanation}</AccordionContent>
                             </AccordionItem>
                          ))}
                        </Accordion>
                    </div>
                  </CardContent>
                </Card>

          )}
          {!loading && !error && !analysisResult && (
               <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-card rounded-lg border border-dashed">
                  <FileText className="h-8 w-8 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Your analysis will appear here.</p>
              </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
