
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertTriangle, Milestone, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const exampleData = {
  contractText: `This Exclusive Recording Agreement ("Agreement") is made on June 1, 2024, between Artist ("Artist") and Global Records ("Company"). Artist agrees to provide exclusive recording services to Company for a term of five (5) years. Company shall own 100% of all master recordings created during the Term. Royalties shall be paid at a rate of 15% of Net Receipts, calculated after all recording costs, marketing, promotion, and a 25% administrative fee have been recouped by the Company.`,
};

const exampleResult = {
  summary: "This is an exclusive recording contract where the artist gives up 100% ownership of their master recordings to the record label for a five-year period in exchange for a 15% royalty on net profits.",
  potentialRisks: [
    {
      clause: "Company shall own 100% of all master recordings",
      risk: "You are permanently giving away the ownership of your sound recordings. This is the most valuable asset you have. The label will control them forever, even after the contract ends.",
      suggestion: "Negotiate for a licensing deal instead of ownership transfer, or demand ownership reverts back to you after a certain number of years (reversion clause)."
    },
    {
      clause: "15% of Net Receipts, calculated after... a 25% administrative fee",
      risk: "The 'Net Receipts' definition is highly unfavorable. The label deducts all costs PLUS an extra 25% fee off the top before calculating your small 15% share. It will be very difficult for you to ever see any money.",
      suggestion: "Challenge the administrative fee entirely. Demand that deductions are limited, transparent, and auditable. Argue for a higher royalty rate based on Gross Receipts if possible."
    }
  ],
  keyTerms: [
      {
          term: "Exclusive Term",
          explanation: "You are legally bound to record only for this label for the entire five-year period. You cannot release music anywhere else."
      },
      {
          term: "Net Receipts",
          explanation: "This is the money left over after the label has paid itself back for every imaginable cost. Unfavorable definitions like this are how artists end up in debt to their own label."
      }
  ]
};

const TypingEffect = ({ text, onComplete, speed = 20 }: { text: string, onComplete: () => void, speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
  },[text]);
  
  useEffect(() => {
    if (displayedText.length < text.length) {
      const timeoutId = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timeoutId);
    } else {
      const onCompleteTimeout = setTimeout(onComplete, 300);
      return () => clearTimeout(onCompleteTimeout);
    }
  }, [displayedText, text, onComplete, speed]);

  return <>{displayedText}</>;
};

export default function ContractAnalysisExample() {
  const [step, setStep] = useState(0); // 0: initial, 1: typing, 2: loading, 3: showing result

  useEffect(() => {
    // This will restart the animation loop if the user clicks "Replay"
    if (step === 0) {
        const timer = setTimeout(() => setStep(1), 500);
        return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="relative">
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">See It In Action</CardTitle>
          <CardDescription>
            Watch a live example of how the analyzer works.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Contract Text</Label>
              <Textarea
                readOnly
                className="min-h-[250px] bg-muted/50 font-code text-xs"
                value={step > 0 ? exampleData.contractText : ''}
              />
            </div>
            <Button disabled className="w-full">
              Analyze Contract
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Overlay and Animated Sequence */}
      <div 
        className={cn(
            "absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-500",
            step === 4 ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="flex h-full w-full items-center justify-center">
            {step < 3 && (
                <div className="p-8 bg-card border rounded-lg shadow-2xl text-center space-y-4 max-w-md mx-auto animate-in fade-in zoom-in-95">
                    <p className="font-semibold text-primary">STEP {step} of 3</p>
                    {step === 1 && <p>Paste the text from your contract into the analyzer.</p>}
                    {step === 2 && <p>Click analyze to let our AI assess the contract's risks.</p>}
                    <div className="flex w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div className="bg-primary transition-all duration-300" style={{width: `${(step / 3) * 100}%`}}></div>
                    </div>
                </div>
            )}
        </div>
      </div>

       <div className="absolute inset-0 p-6 flex items-center justify-center"
        style={{
          opacity: step === 3 ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out',
          pointerEvents: step === 3 ? 'auto' : 'none'
        }}
       >
        <Card className="w-full max-w-xl h-auto bg-card border-2 shadow-2xl animate-in fade-in zoom-in-95">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">AI Analysis Report</CardTitle>
             <CardDescription className="bg-gradient-shimmer text-transparent bg-clip-text animate-shimmer bg-[length:200%_100%]">
              Deconstructing the legalese...
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><Milestone /> Summary</h3>
                <p className="text-muted-foreground text-sm">{exampleResult.summary}</p>
            </div>
            <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger className="text-destructive"><AlertTriangle className="mr-2 h-5 w-5 text-destructive"/>Potential Risk: 100% Ownership Clause</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{exampleResult.potentialRisks[0].risk}</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger><Sparkles className="mr-2 h-5 w-5 text-primary"/>Key Term: Net Receipts</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{exampleResult.keyTerms[1].explanation}</AccordionContent>
                </AccordionItem>
            </Accordion>
            <Button className="w-full mt-6" onClick={() => setStep(step === 4 ? 0 : 4)}>
                {step === 4 ? "Replay Example" : "Try It Yourself"}
            </Button>
          </CardContent>
        </Card>
      </div>

       {/* This is a trick to run the animation sequence */}
       {step < 3 && (
            <div className="hidden">
                {step === 1 && <TypingEffect text={exampleData.contractText} onComplete={() => setStep(2)} speed={5} />}
                {step === 2 && <TypingEffect text="" onComplete={() => setStep(3)} />}
            </div>
        )}
    </div>
  );
}
