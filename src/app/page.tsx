
'use client';

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight, UploadCloud, Users, MessageSquareText, Sparkles, Award, BarChart3, CheckCircle, Star, Zap, UserPlus, Music, PartyPopper, Target, TrendingUp, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { cn } from "@/lib/utils";
import placeholderImages from "@/app/lib/placeholder-images.json";
import { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip as RechartsTooltip, Bar } from 'recharts';
import { Badge } from "@/components/ui/badge";


const chartData = [
  { name: 'Gut Feeling', value: 25, fill: 'hsl(var(--muted))' },
  { name: 'Focus Group Data', value: 85, fill: 'hsl(var(--primary))' },
];

const howItWorksSteps = [
  {
    icon: UploadCloud,
    title: "1. Upload Your Song",
    description: "Securely upload your track (MP3/WAV). You're now doing what A&R teams at major labels do every day.",
    image: placeholderImages.musicProducer.src,
    aiHint: placeholderImages.musicProducer.hint,
  },
  {
    icon: Users,
    title: "2. Reach a Real Audience",
    description: "Your song is sent to a curated panel of listeners—a real focus group—whose tastes match your genre.",
    image: placeholderImages.peopleListening.src,
    aiHint: placeholderImages.peopleListening.hint,
  },
  {
    icon: MessageSquareText,
    title: "3. Gather Actionable Data",
    description: "Receive detailed, structured feedback on everything from the mix to marketability, just like an industry report.",
    image: placeholderImages.analyticsData.src,
    aiHint: placeholderImages.analyticsData.hint,
  },
  {
    icon: Sparkles,
    title: "4. Unlock Key Insights",
    description: "Our analysis engine reviews every comment to give you a clear, executive-level summary. Find your 'it' factor in seconds.",
    image: placeholderImages.dataDashboard.src,
    aiHint: placeholderImages.dataDashboard.hint,
  },
];

const benefits = [
    {
        icon: Target,
        title: "Know It's a Hit—Before You Release",
        description: "Why guess? Test your tracks with a real audience to find out what works and fix what doesn’t before the official release.",
    },
    {
        icon: TrendingUp,
        title: "Major Label Insights. Indie Budget.",
        description: "Access the same data-driven feedback process used by top A&R executives, for a fraction of the cost. Level the playing field.",
    },
    {
        icon: Lightbulb,
        title: "Clear, Actionable Summaries",
        description: "Don't spend hours trying to decipher comments. Our analysis engine reviews all feedback and gives you a clear, actionable summary in seconds.",
    }
]

const testimonials = [
  {
    quote: "I always thought real focus groups were just for major label artists. MusicFocus.Group balanced the scales. The feedback was brutally honest and exactly what I needed to hear.",
    name: "INDIE ROCKER",
    role: "Independent Artist",
    avatar: placeholderImages.musicianPortrait.src,
    aiHint: placeholderImages.musicianPortrait.hint,
  },
  {
    quote: "The analysis pinpointed that my chorus wasn't landing. I rewrote it based on the constructive themes, and the track is now my most popular release. It's like having an A&R team in my pocket.",
    name: "Chloe M.",
    role: "Singer-Songwriter",
    avatar: placeholderImages.singerPortrait.src,
    aiHint: placeholderImages.singerPortrait.hint,
  },
  {
    quote: "This is the disruption the music industry needed. We use MFG to validate tracks for our entire roster. It's faster and more effective than any other method we've tried.",
    name: "David Lee",
    role: "Artist Manager, IMG",
    avatar: placeholderImages.managerPortrait.src,
aiHint: placeholderImages.managerPortrait.hint,
  },
];


export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow relative flex flex-col items-center text-center overflow-x-hidden">
        {/* Hero Section */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 md:p-8 max-w-4xl mx-auto pt-20 pb-16 md:pt-32 md:pb-24">
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold text-foreground mb-6 text-center bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:300%_300%] animate-button-gradient">
            The Secret Weapon of Major Labels, Unleashed.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl">
             For the first time, anyone can have a hit song. We've unlocked the music industry's most powerful tool—the focus group—and made it available to every artist, everywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="group">
              <Link href="/signup" className="text-base px-8 py-3">
                Get Started
                <Zap className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 animate-pulse-slow" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="group text-base px-8 py-3 transition-transform hover:scale-105">
              <Link href="/how-it-works">
                See How It Works
              </Link>
            </Button>
          </div>
        </div>
        
        {/* What is a Focus Group Section */}
        <section className="w-full py-16 md:py-24 bg-background/90 backdrop-blur-sm shadow-2xl">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
                 <div className="text-left p-8 rounded-xl relative bg-transparent border border-transparent 
                 before:absolute before:inset-0 before:-z-10 before:rounded-xl 
                 before:bg-gradient-to-br before:from-primary/20 before:via-accent/20 before:to-primary/20 
                 before:blur-lg before:opacity-50
                 after:absolute after:inset-0 after:-z-10 after:rounded-xl after:bg-card/50">

                    <Badge variant="secondary" className="mb-4">The Secret</Badge>
                    <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">What IS a Music Focus Group?</h2>
                    <p className="text-base text-muted-foreground mb-4">
                        Think of it as a private screening for your song. Before a movie hits theaters, studios show it to a test audience to see what works. Major record labels do the same with music.
                    </p>
                    <p className="text-base text-muted-foreground">
                        They play unreleased tracks for a carefully selected group of listeners to gather raw, honest opinions. This data helps them decide which songs to release, what to change, and how to market them. It's how they turn potential songs into guaranteed hits.
                    </p>
                </div>
                 <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg">
                    <Image 
                        src={placeholderImages.peopleListening.src}
                        alt="People listening to music intently"
                        data-ai-hint={placeholderImages.peopleListening.hint}
                        fill
                        className="object-cover"
                    />
                  </div>
            </div>
        </section>

        {/* The Major Label Playbook Section */}
        <section className="w-full py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12 md:mb-16">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-4 bg-[length:300%_300%] animate-button-gradient">
                       The Major Label Playbook
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                        Labels don't guess, they test. Data drives decisions and mitigates the risk of a failed release.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="bg-card/50 backdrop-blur-sm p-8 rounded-lg border-border/20">
                        <h3 className="font-headline text-xl text-left font-semibold mb-4">Chart Success: Data vs. Gut Feeling</h3>
                         <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
                                <XAxis type="number" hide />
                                <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} width={120} />
                                <RechartsTooltip
                                    cursor={{fill: 'hsl(var(--muted))'}}
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--background))',
                                        borderColor: 'hsl(var(--border))',
                                        borderRadius: 'var(--radius)',
                                    }}
                                />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={35} />
                            </BarChart>
                        </ResponsiveContainer>
                        <p className="text-xs text-muted-foreground text-center mt-2">Source: Industry Insider Analysis (Illustrative Data)</p>
                    </div>
                    <div className="text-left space-y-4">
                        <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg">
                            <p className="text-3xl font-bold text-primary">70-80%</p>
                            <p className="text-sm text-muted-foreground">Of major label singles are focus-grouped before release.</p>
                        </div>
                         <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg">
                            <p className="text-3xl font-bold text-primary">45%</p>
                            <p className="text-sm text-muted-foreground">Increase in streaming performance for tracks refined with audience feedback.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        {/* Call to Action 1 */}
         <section className="w-full py-16 md:py-20 bg-background/90 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                 <h2 className="font-headline text-2xl md:text-3xl font-bold text-foreground mb-4">Stop Guessing. Start Knowing.</h2>
                 <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8">
                    Your music deserves more than just a shot in the dark. Give it the data-driven advantage it needs to succeed.
                </p>
                <Button asChild size="lg" className="group">
                    <Link href="/pricing" className="text-base px-8 py-3">
                        View Pricing & Submit Your Song
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </div>
        </section>

        {/* Benefits Section */}
        <section className="w-full py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16">
                     <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
                       The Indie Artist's Unfair Advantage
                     </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex flex-col items-start text-left">
                            <div className="p-3 bg-primary/10 rounded-full mb-4">
                                <benefit.icon className="h-7 w-7 text-primary" />
                            </div>
                            <h3 className="font-headline text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                            <p className="text-muted-foreground text-sm">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* How It Works Section */}
        <section className="w-full py-16 md:py-24 bg-card/25 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                 From Your Studio to a Guaranteed Hit
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
                Our four-step process transforms your raw talent into a market-tested song. This is how the pros do it.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {howItWorksSteps.map((step, index) => (
                <div key={index}>
                  <Card className="bg-card/50 backdrop-blur-sm shadow-2xl shadow-primary/10 border-border/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300 flex flex-col group h-full hover:-translate-y-2">
                    <CardHeader className="pb-4">
                       <div className="aspect-video relative rounded-md overflow-hidden mb-4">
                        <Image 
                          src={step.image}
                          alt={step.title}
                          data-ai-hint={step.aiHint}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-full">
                          <step.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="font-headline text-lg text-left">{step.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription className="text-left text-sm">{step.description}</CardDescription>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-4 bg-[length:300%_300%] animate-button-gradient">
                       Built for the New Music Economy
                    </h2>
                     <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                        Here's what the first wave of disruptive artists are saying.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                       <div key={index}>
                        <Card className="bg-card/50 backdrop-blur-sm border-border/20 shadow-lg flex flex-col h-full transition-shadow duration-300 hover:shadow-primary/20 hover:-translate-y-2">
                           <CardContent className="pt-6 flex-grow">
                                <p className="text-muted-foreground text-base">"{testimonial.quote}"</p>
                           </CardContent>
                           <CardHeader>
                               <div className="flex items-center gap-4">
                                   <Image src={testimonial.avatar} alt={testimonial.name} width={40} height={40} className="rounded-full" data-ai-hint={testimonial.aiHint}/>
                                   <div>
                                       <p className="font-semibold text-foreground">{testimonial.name}</p>
                                       <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                                   </div>
                               </div>
                           </CardHeader>
                        </Card>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* Call to Action 2 */}
         <section className="w-full py-16 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <Card className="bg-card/50 backdrop-blur-sm p-8 md:p-12 border-primary/20 shadow-2xl shadow-primary/20">
                     <h2 className="font-headline text-2xl md:text-3xl font-bold text-foreground mb-4">Ready to Make a Hit?</h2>
                     <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8">
                        Create a free account and submit your first song for analysis today. Your audience is waiting.
                    </p>
                    <Button asChild size="lg" className="group">
                        <Link href="/signup" className="text-base px-8 py-3">
                            Start for Free
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </Card>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
