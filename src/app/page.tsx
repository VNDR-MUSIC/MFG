
'use client';

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight, UploadCloud, Users, MessageSquareText, Sparkles, Award, User, PencilLine, SlidersHorizontal, Briefcase, SearchCheck, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";

const howItWorksSteps = [
  {
    icon: UploadCloud,
    title: "1. Upload Your Masterpiece",
    description: "Artists securely upload their song (MP3/WAV) along with lyrics and genre information. Choose a feedback package tailored to your needs.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop",
    aiHint: "artist uploading music"
  },
  {
    icon: Users,
    title: "2. Targeted Listener Distribution",
    description: "Your song is distributed to a curated panel of listeners whose preferences match your song's genre and, optionally, specific demographics you target.",
    image: "https://images.unsplash.com/photo-1533139143976-3e9ae5c1a084?q=80&w=2070&auto=format&fit=crop",
    aiHint: "diverse audience listening"
  },
  {
    icon: MessageSquareText,
    title: "3. Gather Constructive Feedback",
    description: "Listeners provide detailed, structured feedback on various aspects like melody, lyrics, production, and overall appeal.",
    image: "https://images.unsplash.com/photo-1558137343-d482613b4829?q=80&w=1974&auto=format&fit=crop",
    aiHint: "feedback form survey"
  },
  {
    icon: Sparkles,
    title: "4. AI-Powered Summary & Insights",
    description: "Our advanced AI analyzes all listener comments to provide a concise summary, highlighting key themes, sentiment, and actionable suggestions.",
    image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=2070&auto=format&fit=crop",
    aiHint: "ai analytics dashboard"
  },
  {
    icon: Award,
    title: "5. Refine and Succeed",
    description: "Use the combined human and AI insights to refine your track, understand your audience better, and make data-driven decisions for your music career.",
    image: "https://images.unsplash.com/photo-1528224391642-17f41f649e8a?q=80&w=2070&auto=format&fit=crop",
    aiHint: "artist success award"
  },
];

const useCases = [
  {
    icon: User,
    title: "Independent Artists",
    description: "Refine your singles before release, test different mixes, and understand how your music resonates with potential fans.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    aiHint: "musician performing stage"
  },
  {
    icon: PencilLine,
    title: "Songwriters & Composers",
    description: "Get feedback on lyrical content, song structure, and melodic appeal for new compositions before pitching or production.",
    image: "https://images.unsplash.com/photo-1458891216473-4f26bb4eb40e?q=80&w=2070&auto=format&fit=crop",
    aiHint: "songwriter notebook ideas"
  },
  {
    icon: SlidersHorizontal,
    title: "Producers & Engineers",
    description: "Gauge the impact of your mix and master quality on a diverse listener base, ensuring your production hits the mark.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop",
    aiHint: "music production studio"
  },
  {
    icon: Briefcase,
    title: "Labels & A&R Teams",
    description: "Assess the commercial potential of new artists and songs, make informed signing decisions, and guide artist development.",
    image: "https://images.unsplash.com/photo-1616131450257-9a13312c14c3?q=80&w=1964&auto=format&fit=crop",
    aiHint: "record label office"
  },
  {
    icon: SearchCheck,
    title: "Music Marketers",
    description: "Understand target audience preferences and identify key selling points for promotional campaigns.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
    aiHint: "marketing strategy analytics"
  },
  {
    icon: BarChart3,
    title: "Playlist Curators",
    description: "Discover new tracks and gauge listener reactions to help in curating popular playlists.",
    image: "https://images.unsplash.com/photo-1611244422212-04313a26a8d3?q=80&w=1974&auto=format&fit=crop",
    aiHint: "playlist curation app"
  }
];


export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow relative flex flex-col items-center text-center overflow-x-hidden">
        {/* Hero Section */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 md:p-8 max-w-4xl mx-auto pt-20 pb-16 md:pt-32 md:pb-24">
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold text-foreground mb-6 animate-fade-in-down">
            Data-Driven Feedback for <span className="text-primary">Better Music.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-fade-in-up">
            Unlock your music's potential. Replace guesswork with genuine listener feedback and powerful AI analysis to create songs that resonate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
            <Button asChild size="lg" className="group">
              <Link href="/signup" className="text-base px-8 py-3">
                Start for Free
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="group text-base px-8 py-3">
              <Link href="/how-it-works">
                How It Works
              </Link>
            </Button>
          </div>
        </div>

        {/* How It Works Section */}
        <section className="w-full py-16 md:py-24 bg-background/90 backdrop-blur-sm rounded-t-3xl shadow-2xl my-12 md:my-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
                Music Focus<span className="text-accent">.</span>Group
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                SongSmith Analytics connects you with real listeners to gather authentic feedback on your music. Our platform then uses AI to distill this feedback into actionable insights, helping you create better songs.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {howItWorksSteps.map((step, index) => (
                <Card key={index} className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300 flex flex-col">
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
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="w-full py-16 md:py-24 bg-background/90 backdrop-blur-sm shadow-2xl my-12 md:my-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent mb-4">
                For Every Stage of the Journey
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                SongSmith Analytics is designed for a wide range of music creators and professionals. Discover how our platform can help you achieve your goals.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <Card key={index} className="bg-card/80 shadow-2xl shadow-accent/10 border-border/20 hover:border-accent/50 hover:shadow-accent/20 transition-all duration-300 flex flex-col">
                  <CardHeader className="pb-4">
                    <div className="aspect-video relative rounded-md overflow-hidden mb-4">
                      <Image 
                        src={useCase.image}
                        alt={useCase.title}
                        data-ai-hint={useCase.aiHint}
                        layout="fill"
                        objectFit="cover"
                         className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-accent/10 rounded-full">
                        <useCase.icon className="h-6 w-6 text-accent" />
                      </div>
                      <CardTitle className="font-headline text-lg text-left">{useCase.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription className="text-left text-sm">{useCase.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
             <div className="text-center mt-12 md:mt-16">
                <Button asChild size="lg" className="group">
                    <Link href="/pricing" className="text-base px-8 py-3">
                        Explore Plans & Get Started
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <style jsx global>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animation-delay-300 { animation-delay: 0.3s; }
      `}</style>
    </div>
  );
}
