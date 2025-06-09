
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is SongSmith Analytics?",
    answer: "SongSmith Analytics is a platform designed to help musicians get valuable feedback on their songs. We connect artists with a curated panel of listeners and provide AI-powered summaries to offer actionable insights.",
  },
  {
    question: "How do I submit a song for review?",
    answer: "Once you sign up as an artist, you can navigate to your dashboard and use the song submission form. You'll need to upload your audio file (MP3 or WAV) and provide some details about your track.",
  },
  {
    question: "What kind of feedback will I receive?",
    answer: "You'll receive written comments from individual listeners covering aspects like melody, lyrics, production, and overall appeal. For premium tiers, you also get an AI-generated summary highlighting key themes and suggestions.",
  },
  {
    question: "How are listeners selected?",
    answer: "Listeners apply to join our panel and provide information about their music preferences and listening habits. We match songs to listeners based on genre and other relevant criteria to ensure relevant feedback.",
  },
  {
    question: "Can I choose who listens to my song?",
    answer: "While you can't pick individual listeners, our premium plans offer demographic targeting options, allowing you to specify the types of listeners you want feedback from (e.g., based on age, location, or preferred genres).",
  },
  {
    question: "What file formats do you accept for song uploads?",
    answer: "We currently accept MP3 and WAV file formats.",
  },
  {
    question: "How long does it take to get feedback?",
    answer: "The turnaround time for feedback typically ranges from 3 to 7 business days, depending on the selected package and current demand. We strive to deliver insights as quickly as possible.",
  },
  {
    question: "Is my music secure on your platform?",
    answer: "Yes, we take music security seriously. Your uploaded tracks are only accessible to our team and the assigned listeners for review purposes. We do not share or distribute your music without your consent.",
  },
];

export default function FaqPage() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <section className="text-center mb-12">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
             <HelpCircle className="h-8 w-8" /> Frequently Asked Questions
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Find answers to common questions about SongSmith Analytics services and platform.
          </p>
        </section>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b-border/50">
              <AccordionTrigger className="text-left font-headline text-base hover:no-underline hover:text-primary py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <section className="mt-16 text-center">
            <h2 className="font-headline text-xl font-semibold mb-3">Still have questions?</h2>
            <p className="text-muted-foreground text-sm">If you can't find the answer you're looking for, feel free to <a href="/contact" className="text-primary hover:underline">contact our support team</a>.</p>
        </section>
      </div>
    </AppLayout>
  );
}
