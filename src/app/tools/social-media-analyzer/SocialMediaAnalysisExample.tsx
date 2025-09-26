
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShieldCheck, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

const exampleData = {
  postContent: "Can't believe my new track 'Sunset Drive' just hit 1M streams! Huge thanks to everyone who listened. Feeling blessed. 🙏 #grateful #musicproducer",
  artistPersona: "I'm an up-and-coming electronic music producer. My brand is ambitious, professional, and focused on high-quality sound design. I target electronic music fans and other producers.",
};

const exampleResult = {
  overallImpact: "Neutral",
  brandAlignment: "The post is somewhat aligned with a professional persona but the tone is generic. Using terms like 'blessed' and the prayer emoji can come across as cliché and may not resonate with a professional producer audience.",
  audienceEngagement: "The post will likely receive positive but forgettable engagement. It lacks a strong call-to-action or a unique voice to drive meaningful conversation.",
  potentialRisks: "The primary risk is being perceived as generic. It doesn't differentiate you from thousands of other producers sharing similar milestone posts. This is a missed opportunity to reinforce your unique brand.",
  recommendations: "Instead of a generic thank you, offer value. Consider a post like: 'Sunset Drive just crossed 1M streams! To celebrate, I'm dropping a behind-the-scenes video of how I made the lead synth. What tutorials do you want to see next?' This engages other producers, showcases your skill, and strengthens your brand."
};

const TypingEffect = ({ text, onComplete }: { text: string, onComplete: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    // Reset when text changes
    setDisplayedText('');
  }, [text]);

  useEffect(() => {
    if (displayedText.length < text.length) {
      const timeoutId = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, 30);
      return () => clearTimeout(timeoutId);
    } else {
      const onCompleteTimeout = setTimeout(onComplete, 500);
      return () => clearTimeout(onCompleteTimeout);
    }
  }, [displayedText, text, onComplete]);

  return <>{displayedText}</>;
};

export default function SocialMediaAnalysisExample() {
  const [step, setStep] = useState(0); // 0: initial, 1: typing post, 2: typing persona, 3: loading, 4: showing result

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
              <Label>Post Content</Label>
              <Textarea
                readOnly
                className="min-h-[150px] bg-muted/50"
                value={step >= 1 ? exampleData.postContent : ''}
              />
            </div>
            <div className="space-y-2">
              <Label>Artist Persona</Label>
              <Textarea
                readOnly
                className="min-h-[150px] bg-muted/50"
                value={step >= 2 ? exampleData.artistPersona : ''}
              />
            </div>
            <Button disabled className="w-full">
              Analyze Post
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Overlay and Animated Sequence */}
      <div 
        className={cn(
            "absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-500",
            step === 5 ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="flex h-full w-full items-center justify-center">
            {step < 4 && (
                <div className="p-8 bg-card border rounded-lg shadow-2xl text-center space-y-4 max-w-md mx-auto animate-in fade-in zoom-in-95">
                    <p className="font-semibold text-primary">STEP {step} of 4</p>
                    {step === 1 && <p>First, input the social media post you want to analyze.</p>}
                    {step === 2 && <p>Next, describe your artist persona, brand, and audience.</p>}
                    {step === 3 && <p>Click analyze to let our AI assess the post's impact.</p>}
                    <div className="flex w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div className="bg-primary transition-all duration-300" style={{width: `${(step / 4) * 100}%`}}></div>
                    </div>
                </div>
            )}
        </div>
      </div>

       <div className="absolute inset-0 p-6 flex items-center justify-center"
        style={{
          opacity: step === 4 ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out',
          pointerEvents: step === 4 ? 'auto' : 'none'
        }}
       >
        <Card className="w-full max-w-xl h-auto bg-card border-2 shadow-2xl animate-in fade-in zoom-in-95">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                  <CardTitle className="font-headline text-2xl">Overall Impact</CardTitle>
              </div>
              <Badge variant="secondary">Neutral</Badge>
            </div>
             <CardDescription className="bg-gradient-shimmer text-transparent bg-clip-text animate-shimmer bg-[length:200%_100%]">
              The predicted effect on your career.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger><ShieldCheck className="mr-2 h-5 w-5 text-primary"/>Brand Alignment</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{exampleResult.brandAlignment}</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                    <AccordionTrigger><Lightbulb className="mr-2 h-5 w-5 text-primary"/>Recommendations</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{exampleResult.recommendations}</AccordionContent>
                </AccordionItem>
            </Accordion>
            <Button className="w-full mt-6" onClick={() => setStep(step === 5 ? 0: 5)}>
                {step === 5 ? "Replay Example" : "Try It Yourself"}
            </Button>
          </CardContent>
        </Card>
      </div>

       {/* This is a trick to run the animation sequence */}
       {step < 4 && (
            <div className="hidden">
                {step === 1 && <TypingEffect text={exampleData.postContent} onComplete={() => setStep(2)} />}
                {step === 2 && <TypingEffect text={exampleData.artistPersona} onComplete={() => setStep(3)} />}
                {step === 3 && <TypingEffect text="" onComplete={() => setStep(4)} />}
            </div>
        )}
    </div>
  );
}
