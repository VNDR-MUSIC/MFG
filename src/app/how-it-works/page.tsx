
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Music, Send, Mic, Headphones, ListChecks, Award } from "lucide-react";

// Placeholder UserPlus icon if not in lucide-react
const UserPlus = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="8.5" cy="7" r="4"/>
    <line x1="20" y1="8" x2="20" y2="14"/>
    <line x1="17" y1="11" x2="23" y2="11"/>
  </svg>
);

const artistSteps = [
  { id: 1, title: "Sign Up & Create Profile", description: "Join the movement. Set up your artist profile and prepare to make data-driven music.", icon: UserPlus },
  { id: 2, title: "Submit Your Song", description: "Upload your track and choose a feedback package. This is where you level the playing field.", icon: Music },
  { id: 3, title: "Target Your Audience", description: "Optionally, specify listener demographics for focused feedback, just like a major label would.", icon: Users },
  { id: 4, title: "Receive Your Report", description: "Our focus group listens and provides feedback. Get raw comments and a powerful AI-powered summary.", icon: Send },
  { id: 5, title: "Refine Your Hit", description: "Use the insights to refine your music, connect with your audience, and release with confidence.", icon: Award },
];

const listenerSteps = [
  { id: 1, title: "Join Our Listener Panel", description: "Sign up and tell us about your music tastes. Become an influencer in the new music economy.", icon: UserPlus },
  { id: 2, title: "Accept Review Invites", description: "Receive invitations to listen to new, unreleased music that matches your profile.", icon: Mic },
  { id: 3, title: "Give Your Expert Opinion", description: "Listen to the track and provide honest, constructive feedback. Your voice matters.", icon: Headphones },
  { id: 4, title: "Shape the Future of Music", description: "See a record of songs you've reviewed and know you're contributing to real artists' careers.", icon: ListChecks },
  { id: 5, title: "Get Rewarded", description: "Earn points or other incentives for quality reviews (feature coming soon).", icon: Award },
];

export default function HowItWorksPage() {
  return (
    <AppLayout>
      <div className="space-y-12">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">How It Works</h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            We're democratizing the music industry. Here’s how you can join, whether you're an artist or a listener.
          </p>
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-8 text-center flex items-center justify-center gap-3">
            <Music className="h-7 w-7 text-accent" /> For Artists: The Path to a Hit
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

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-8 text-center flex items-center justify-center gap-3">
            <Headphones className="h-7 w-7 text-accent" /> For Listeners: Become an Influencer
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listenerSteps.map((step) => (
              <Card key={step.id} className="bg-card shadow-lg hover:shadow-accent/20 transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4">
                     <div className="p-3 bg-accent/10 rounded-full">
                      <step.icon className="h-7 w-7 text-accent" />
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
      </div>
    </AppLayout>
  );
}
