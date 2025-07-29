
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Music, Send, Mic, Headphones, ListChecks, Award, UserPlus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const artistSteps = [
  { id: 1, title: "Sign Up & Create Profile", description: "Join the movement. Set up your artist profile and prepare to make data-driven music.", icon: UserPlus },
  { id: 2, title: "Submit Your Song", description: "Upload your track and choose a feedback package. This is where you level the playing field.", icon: Music },
  { id: 3, title: "Target Your Audience", description: "Optionally, specify listener demographics for focused feedback, just like a major label would.", icon: Users },
  { id: 4, title: "Receive Your Report", description: "Our focus group listens and provides feedback. Get raw comments and a powerful AI-powered summary.", icon: Send },
  { id: 5, title: "Refine Your Hit", description: "Use the insights to refine your music, connect with your audience, and release with confidence.", icon: Award },
];

export default function HowItWorksPage() {
  return (
    <AppLayout>
      <div className="space-y-12">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">How It Works for Artists</h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            We're democratizing the music industry. Here’s how you can leverage our platform to create your next hit.
          </p>
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-8 text-center flex items-center justify-center gap-3">
            <Music className="h-7 w-7 text-accent" /> The Path to a Market-Tested Hit
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artistSteps.map((step) => (
              <Card key={step.id} className="bg-card shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <step.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{step.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="text-center bg-card p-10 rounded-lg">
            <h2 className="font-headline text-2xl font-semibold mb-3">Curious about the other side?</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto text-sm">Learn how we recruit and reward the listeners who provide valuable feedback on your tracks.</p>
            <Button asChild variant="outline">
                <Link href="/listeners">Learn About Our Listeners</Link>
            </Button>
        </section>
      </div>
    </AppLayout>
  );
}
