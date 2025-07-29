
'use client';

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight, UploadCloud, Users, MessageSquareText, Sparkles, Award, BarChart3, CheckCircle, Star, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { VsdLogo } from "@/components/layout/VsdLogo";

const howItWorksSteps = [
  {
    icon: UploadCloud,
    title: "1. Upload Your Song",
    description: "Securely upload your track (MP3/WAV). You're now doing what A&R teams at major labels do every day.",
    image: "https://placehold.co/600x400.png",
    aiHint: "music studio producer"
  },
  {
    icon: Users,
    title: "2. Reach a Real Audience",
    description: "Your song is sent to a curated panel of listeners—a real focus group—whose tastes match your genre.",
    image: "https://placehold.co/600x400.png",
    aiHint: "people listening music"
  },
  {
    icon: MessageSquareText,
    title: "3. Gather Actionable Data",
    description: "Receive detailed, structured feedback on everything from the mix to marketability, just like an industry report.",
    image: "https://placehold.co/600x400.png",
    aiHint: "analytics chart data"
  },
  {
    icon: Sparkles,
    title: "4. Unlock Key Insights",
    description: "Our analysis engine reviews every comment to give you a clear, executive-level summary. Find your 'it' factor in seconds.",
    image: "https://placehold.co/600x400.png",
    aiHint: "data visualization dashboard"
  },
];

const benefits = [
    {
        icon: Award,
        title: "Know It's a Hit—Before You Release",
        description: "Why guess? Test your tracks with a real audience to find out what works and fix what doesn’t before the official release.",
    },
    {
        icon: BarChart3,
        title: "Major Label Insights. Indie Budget.",
        description: "Access the same data-driven feedback process used by top A&R executives, for a fraction of the cost. Level the playing field.",
    },
    {
        icon: Sparkles,
        title: "Clear, Actionable Summaries",
        description: "Don't spend hours trying to decipher comments. Our analysis engine reviews all feedback and gives you a clear, actionable summary in seconds.",
    }
]

const pricingTiers = [
  {
    name: "Free",
    description: "Sign up and explore the platform, no cost involved.",
    features: [
      "Create a Free Account",
      "Explore Artist & Listener Dashboards",
      "Access to 'Feedback Analysis' tool (with sample data)",
    ],
    cta: "Sign Up for Free",
    href: "/signup",
    icon: UserPlus,
    recommended: false,
    price: "0",
  },
  {
    name: "Premium Review",
    description: "In-depth analysis and powerful insights.",
    features: [
      "Everything in Free, plus:",
      "Submit Your Songs (paid per submission)",
      "25 Listener Reviews per Song",
      "Advanced Demographic Targeting",
      "Detailed Written Feedback",
      "Full 'Feedback Analysis' Access",
    ],
    cta: "Get Started",
    href: "/pricing",
    icon: Star,
    recommended: true,
  },
  {
    name: "A&R Special",
    description: "Direct feedback from industry professionals.",
    features: [
      "Everything in Premium, plus:",
      "Review by 2 A&R Professionals",
      "Industry Potential Assessment",
      "Personalized Video Feedback Snippet",
    ],
    cta: "Learn More",
    href: "/pricing",
    icon: Zap,
    recommended: false,
  },
];

const testimonials = [
  {
    quote: "I always thought real focus groups were just for major label artists. This platform balanced the scales. The feedback was brutally honest and exactly what I needed to hear.",
    name: "INDIE ROCKER",
    role: "Independent Artist",
    avatar: "https://placehold.co/100x100/1a0b2e/ffffff.png?text=I",
  },
  {
    quote: "The analysis pinpointed that my chorus wasn't landing. I rewrote it based on the constructive themes, and the track is now my most popular release. It's like having an A&R team in my pocket.",
    name: "Chloe M.",
    role: "Singer-Songwriter",
    avatar: "https://placehold.co/100x100/1a0b2e/ffffff.png?text=C",
  },
  {
    quote: "This is the disruption the music industry needed. We use SongSmith to validate tracks for our entire roster. It's faster and more effective than any other method we've tried.",
    name: "David Lee",
    role: "Artist Manager",
    avatar: "https://placehold.co/100x100/1a0b2e/ffffff.png?text=D",
  },
];


export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow relative flex flex-col items-center text-center overflow-x-hidden">
        {/* Hero Section */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 md:p-8 max-w-4xl mx-auto pt-20 pb-16 md:pt-32 md:pb-24">
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold text-foreground mb-6 text-center animate-fade-in-down bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent">
            The Secret Weapon of Major Labels <br /> is Now Yours.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-fade-in-up [animation-delay:0.2s]">
             For the first time, anyone can have a hit song. We've unlocked the music industry's most powerful tool—the focus group—and made it available to every artist, everywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up [animation-delay:0.4s]">
            <Button asChild size="lg" className="group transition-transform hover:scale-105">
              <Link href="/signup" className="text-base px-8 py-3">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="group text-base px-8 py-3 transition-transform hover:scale-105">
              <Link href="/how-it-works">
                See How It Works
              </Link>
            </Button>
          </div>
        </div>

        {/* Benefits Section */}
        <section className="w-full py-16 md:py-24 bg-background/90 backdrop-blur-sm shadow-2xl my-12 md:my-16 animate-fade-in-up [animation-delay:0.6s]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                 Music Focus<span className="text-primary">.</span>Group
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
                Our four-step process transforms your raw talent into a market-tested hit. This is how the pros do it.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {howItWorksSteps.map((step, index) => (
                <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${0.2 * (index + 1)}s` }}>
                  <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300 flex flex-col group h-full hover:-translate-y-2">
                    <CardHeader className="pb-4">
                       <div className="aspect-video relative rounded-md overflow-hidden mb-4">
                        <Image 
                          src={step.image}
                          alt={step.title}
                          data-ai-hint={step.aiHint}
                          layout="fill"
                          objectFit="cover"
                          className="group-hover:scale-105 transition-transform duration-500"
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

        {/* Pricing Preview Section */}
        <section className="w-full py-16 md:py-24 bg-background/90 backdrop-blur-sm shadow-2xl my-12 md:my-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-accent to-primary bg-clip-text text-transparent mb-4">
                Pricing that Empowers
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                Start for free, then choose a plan that fits your needs. Your first hit is closer than you think.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
              {pricingTiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={`flex flex-col bg-card/80 shadow-2xl shadow-primary/10 border-border/20 transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2 ${
                    tier.recommended ? "border-2 border-primary ring-4 ring-primary/10 relative" : "hover:border-primary/50"
                  }`}
                >
                  {tier.recommended && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-lg shadow-primary/30">
                      Recommended
                    </div>
                  )}
                  <CardHeader className="pb-4 text-center">
                    <div className="flex items-center justify-center mb-4">
                      <tier.icon className={`h-10 w-10 ${tier.recommended ? 'text-primary' : 'text-accent'}`} />
                    </div>
                    <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                    <CardDescription className="text-muted-foreground h-10 text-sm">{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow mt-4">
                    {tier.price ? (
                        <div className='text-center mb-6'>
                            <span className="text-4xl font-extrabold">Free</span>
                        </div>
                    ) : (
                        <div className='text-center mb-6 h-[40px] flex items-center justify-center'>
                            <span className="text-muted-foreground">Paid Submissions</span>
                        </div>
                    )}
                    <ul className="space-y-3 text-sm text-left">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardContent>
                     <Button asChild className="w-full text-base py-5 mt-4 transition-transform hover:scale-105" variant={tier.recommended ? "default" : "outline"}>
                        <Link href={tier.href}>{tier.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
             <div className="text-center mt-12">
                <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">Paid submissions use USD or <VsdLogo className="inline h-4 w-4"/> VSD Tokens. <Link href="/pricing" className="text-primary font-semibold hover:underline">See all options</Link>.</div>
             </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-4">
                       Built for the New Music Economy
                    </h2>
                     <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                        Here's what the first wave of disruptive artists are saying.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                       <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${0.2 * (index + 1)}s` }}>
                        <Card className="bg-card/80 border-border/20 shadow-lg flex flex-col h-full transition-transform duration-300 hover:-translate-y-2">
                           <CardContent className="pt-6 flex-grow">
                                <p className="text-muted-foreground text-base">"{testimonial.quote}"</p>
                           </CardContent>
                           <CardHeader>
                               <div className="flex items-center gap-4">
                                   <Image src={testimonial.avatar} alt={testimonial.name} width={40} height={40} className="rounded-full" data-ai-hint="person avatar"/>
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

      </main>
      <Footer />
    </div>
  );
}
