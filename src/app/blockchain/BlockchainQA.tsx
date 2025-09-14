"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getBlockchainAnswerAction } from "./actions";
import type { BlockchainQAOutput } from "@/ai/flows/blockchain-qa";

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
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, AlertTriangle, HelpCircle, Sparkles, BrainCircuit } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const formSchema = z.object({
  question: z
    .string()
    .min(10, { message: "Your question must be at least 10 characters." })
    .max(500, { message: "Your question must be 500 characters or less." }),
});

export default function BlockchainQA() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BlockchainQAOutput | null>(null);
  const [lastQuestion, setLastQuestion] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setResult(null);
    setLastQuestion(values.question);
    try {
      const response = await getBlockchainAnswerAction(values);
      setResult(response);
    } catch (e) {
      setError("An unexpected error occurred. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <TooltipProvider>
      <section>
        <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2 flex items-center justify-center gap-3">
                  <BrainCircuit className="w-8 h-8 text-primary" />
                  Ask the AI
              </h2>
              <p className="text-md md:text-lg text-muted-foreground max-w-2xl mx-auto">
                  Got a question? Our AI is trained on the core concepts to give you simple, straight-to-the-point answers.
              </p>
          </div>
        <div className="max-w-3xl mx-auto">
          <div className="animated-gradient-border mb-8">
              <Card className="bg-card/80 backdrop-blur-sm">
              <CardContent className="pt-6">
                  <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                      control={form.control}
                      name="question"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Your Question</FormLabel>
                          <FormControl>
                              <Input placeholder="e.g., How can a blockchain help me get paid faster?" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                      />
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button type="submit" disabled={loading} className="w-full">
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {loading ? "Thinking..." : "Get Answer"}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Submit your question to our AI for a detailed explanation.</p>
                        </TooltipContent>
                      </Tooltip>
                  </form>
                  </Form>
              </CardContent>
              </Card>
          </div>

          {loading && (
            <div className="flex items-center justify-center h-40 bg-card/50 rounded-lg border border-dashed">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {error && (
              <div className="flex flex-col items-center justify-center h-40 bg-destructive/10 text-destructive-foreground rounded-lg border border-dashed border-destructive">
                  <AlertTriangle className="h-8 w-8 text-destructive mb-2" />
                  <p className="font-semibold">Failed to Get Answer</p>
                  <p className="text-sm">{error}</p>
              </div>
          )}

          {result && (
            <div className="animated-gradient-border">
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                      <HelpCircle className="w-6 h-6 text-muted-foreground mt-1" />
                      <span className="text-muted-foreground">{lastQuestion}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex items-start gap-3">
                  <Sparkles className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-foreground/90">{result.answer}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </TooltipProvider>
  );
}
