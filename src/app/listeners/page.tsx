
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Music, Send, Mic, Headphones, ListChecks, Award, UserPlus, Wallet, BarChart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const listenerSteps = [
  { id: 1, title: "1. Build Your Profile", description: "Sign up for free and tell us what you love to listen to. Your taste profile is your key to getting matched with the right music.", icon: UserPlus },
  { id: 2, title: "2. Receive Exclusive Invites", description: "Get notified when new, unreleased music matching your profile is available for review. These are exclusive opportunities.", icon: Mic },
  { id: 3, title: "3. Give Quality Feedback", description: "Listen carefully and provide honest, constructive feedback. Artists rely on your insights, from the mix to the melody.", icon: Headphones },
  { id: 4, title: "4. Get Paid for Your Time", description: "Once your review is complete, you get paid. It's that simple. Your expert opinion has real value here.", icon: Wallet },
];

const faqs = [
  {
    question: "How much can I earn per review?",
    answer: "Payment varies depending on the review tier selected by the artist. More in-depth reviews for 'A&R Special' tiers will command a higher payment than 'Premium Reviews'. Our goal is to make payments competitive and fair for your time and expertise.",
  },
  {
    question: "How do I get paid?",
    answer: "Payments are made in VSD tokens, which can be held, traded, or used for other services within our ecosystem. We are working on direct-to-fiat payout options for the future.",
  },
  {
    question: "What makes a good review?",
    answer: "A good review is detailed, specific, and constructive. Instead of just saying 'I liked it,' explain why. Did the chorus hook you? Was the bassline compelling? Could the vocals be more prominent in the mix? Actionable insights are what artists are looking for.",
  },
    {
    question: "How many songs can I review?",
    answer: "There's no limit! As long as your listener score remains high (based on the quality and consistency of your feedback), you'll continue to receive invites for new music that matches your profile.",
  },
];


export default function ListenersPage() {
  return (
    <AppLayout>
      <div className="space-y-16">
        <section className="text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mb-4">
             Your Taste Has Value.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            Stop just listening to music—start shaping it. At MusicFocus.Group, you're not a passive consumer; you're a paid tastemaker. We connect you with emerging artists who will pay for your expert opinion on their unreleased tracks.
          </p>
           <Button asChild size="lg" className="mt-8">
                <Link href="/signup?role=listener">Become a Listener & Get Paid</Link>
            </Button>
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-8 text-center flex items-center justify-center gap-3">
            <ListChecks className="h-7 w-7 text-accent" /> From Your Ears to Your Wallet
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {listenerSteps.map((step) => (
              <Card key={step.id} className="bg-card shadow-lg hover:shadow-primary/20 transition-shadow duration-300 text-center">
                <CardHeader>
                   <div className="mx-auto p-4 bg-primary/10 rounded-full w-fit mb-4">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                  <CardTitle className="font-headline text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-lg">
            <div>
                <h2 className="font-headline text-2xl font-semibold mb-4 text-primary">The Economics of Influence</h2>
                <p className="text-muted-foreground mb-4 text-sm">We believe in transparency. When an artist pays for a 'Premium Review' or 'A&R Special,' they are funding a pool to reward our listener panel. A significant portion of that fee is allocated directly to the listeners who provide quality feedback. The remainder supports the platform, technology, and operations that make it all possible.</p>
                <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-1"/> <div><span className="font-semibold text-foreground">Artist Pays for Feedback:</span> An artist submits their song and purchases a review package.</div></li>
                    <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-1"/> <div><span className="font-semibold text-foreground">Listener Pool is Funded:</span> A percentage of the fee is immediately designated for listener rewards.</div></li>
                    <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-1"/> <div><span className="font-semibold text-foreground">You Get Paid for Your Review:</span> You accept an invite, provide your valuable feedback, and the funds are released to you.</div></li>
                </ul>
            </div>
            <div>
                 <Card className="bg-background">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BarChart className="text-accent"/>A Virtuous Cycle</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">This model ensures that artists get the high-quality feedback they need to succeed, and you get fairly compensated for providing it. Better feedback leads to better music and more opportunities for everyone.</p>
                    </CardContent>
                 </Card>
            </div>
        </section>
        
        <section>
          <h2 className="font-headline text-2xl font-semibold mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-border/50">
                <AccordionTrigger className="text-left font-headline text-base hover:no-underline hover:text-primary py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="text-center bg-card p-10 rounded-lg shadow-2xl shadow-primary/20">
             <h2 className="font-headline text-2xl font-bold text-primary mb-4">Ready to Influence the Next Hit?</h2>
             <p className="text-muted-foreground mb-6 max-w-xl mx-auto text-sm">Your journey as a paid music tastemaker starts now. Create your free profile and start getting paid for your passion.</p>
             <Button asChild size="lg">
                <Link href="/signup?role=listener">Create Your Listener Account</Link>
            </Button>
        </section>

      </div>
    </AppLayout>
  );
}
