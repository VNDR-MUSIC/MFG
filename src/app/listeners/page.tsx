
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { UserPlus, Wallet, BarChart, CheckCircle, Headphones, Mic } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import placeholderImages from "@/app/lib/placeholder-images.json";
import { VsdLogo } from "@/components/layout/VsdLogo";

const carouselItems = [
  {
    icon: Headphones,
    title: "Discover Exclusive Music",
    description: "Get early access to unreleased tracks from emerging artists across the globe. Be the first to hear the next big hit.",
    image: placeholderImages.peopleListening
  },
  {
    icon: Mic,
    title: "Shape the Future of Music",
    description: "Your detailed, constructive feedback directly influences artists' creative decisions. Your opinion matters and helps create better music.",
    image: placeholderImages.musicProducer
  },
  {
    icon: Wallet,
    title: "Earn VSD Tokens for Your Taste",
    description: "Receive VSD tokens as a reward for every qualified review you submit. Your passion for music is now a valuable asset.",
    image: placeholderImages.analyticsData
  }
];

const howItWorksSteps = [
  { id: 1, title: "Create Your Listener Profile", description: "Sign up for free and detail your music tastes. This helps us match you with music you'll love.", icon: UserPlus },
  { id: 2, title: "Review New Music", description: "Receive invites to listen to exclusive, unreleased tracks and provide your honest, constructive feedback.", icon: Headphones },
  { id: 3, title: "Get Paid in VSD", description: "For every completed review, your account is credited with VSD tokens, the official currency of the VSD Network.", icon: Wallet },
];

export default function ListenersPage() {
  return (
    <AppLayout>
      <div className="space-y-16">
        <section className="text-center pt-8 pb-12">
          <div className="flex justify-center items-center gap-4 mb-4">
              <VsdLogo className="h-12 w-12"/>
              <h1 className="font-headline text-4xl md:text-5xl font-extrabold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:300%_300%] animate-button-gradient">
                 Get Paid for Your Taste.
              </h1>
          </div>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            At MusicFocus.Group, your opinion is a currency. We connect you with artists who will pay you in VSD tokens for your expert feedback on their unreleased music.
          </p>
           <Button asChild size="lg" className="mt-8">
                <Link href="/signup?role=listener">Become a Paid Listener</Link>
            </Button>
        </section>

        <section>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {carouselItems.map((item, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="bg-card/80 overflow-hidden">
                      <div className="grid md:grid-cols-2 items-center">
                        <div className="p-8 md:p-12 order-2 md:order-1">
                          <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                            <item.icon className="h-7 w-7 text-primary" />
                          </div>
                          <h3 className="font-headline text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                          <p className="text-muted-foreground">{item.description}</p>
                        </div>
                        <div className="order-1 md:order-2 aspect-video md:aspect-square relative">
                          <Image
                              src={item.image.src}
                              alt={item.image.alt}
                              data-ai-hint={item.image.hint}
                              fill
                              className="object-cover"
                          />
                           <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-card via-card/50 to-transparent"></div>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex"/>
            <CarouselNext className="hidden md:flex"/>
          </Carousel>
        </section>

         <section>
          <div className="text-center mb-10">
              <h2 className="font-headline text-2xl md:text-3xl font-bold mb-3">How It Works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">A simple, three-step process to turn your passion for music into rewards.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {howItWorksSteps.map((step) => (
              <Card key={step.id} className="bg-card shadow-lg text-center p-6">
                 <div className="mx-auto p-4 bg-primary/10 rounded-full w-fit mb-4">
                      <step.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-lg">{step.title}</CardTitle>
                <CardContent className="p-0 pt-2">
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-lg">
            <div>
                <h2 className="font-headline text-2xl font-semibold mb-4 text-primary flex items-center gap-3"><VsdLogo className="h-8 w-8"/>What Are VSD Tokens?</h2>
                <p className="text-muted-foreground mb-4 text-sm">VSD is the native token of the VSD Network, an ecosystem built for music creators and fans. When you earn VSD tokens on MusicFocus.Group, you're not just getting paid—you're gaining a stake in a growing music economy.</p>
                <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-1"/> <div><span className="font-semibold text-foreground">Utility & Governance:</span> Use VSD to access exclusive features, vote on platform proposals, and more.</div></li>
                    <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-1"/> <div><span className="font-semibold text-foreground">Tradable Asset:</span> VSD tokens can be held, traded, or used across the expanding VSD Network of partner apps.</div></li>
                    <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-1"/> <div><span className="font-semibold text-foreground">Fair Compensation:</span> Our model ensures you are fairly rewarded for your valuable insights, creating a sustainable system for artists and listeners.</div></li>
                </ul>
            </div>
            <div>
                 <Card className="bg-background">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BarChart className="text-accent"/>A Virtuous Cycle</CardTitle>
                        <CardDescription>Artists get the feedback they need, and you get compensated for your valuable time and taste.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">This model ensures that better feedback leads to better music and more opportunities for everyone in the ecosystem. Your contribution directly fuels the next wave of great music.</p>
                         <Button asChild variant="secondary" className="mt-4">
                            <Link href="https://vsd.network" target="_blank">Learn about VSD Network</Link>
                        </Button>
                    </CardContent>
                 </Card>
            </div>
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

    