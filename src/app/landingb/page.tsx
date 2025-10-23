
'use client';

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight, UploadCloud, Users, MessageSquareText, Sparkles, Star, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import placeholderImages from "@/app/lib/placeholder-images.json";
import { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip as RechartsTooltip, Bar } from 'recharts';
import { Badge } from "@/components/ui/badge";

const sliderContent = [
  {
    heading: "Your Song, Your Audience, Real Feedback",
    subtext: "Take your music straight to the people who matter. Our independent music focus group lets every artist get honest, actionable feedback—no label gatekeepers, no limits."
  },
  {
    heading: "The People Decide the Hits",
    subtext: "Connect with real listeners, refine your tracks, and see how your music resonates. For the first time, independent artists can harness the power of a true focus group."
  },
  {
    heading: "Where Independent Music Gets Real",
    subtext: "Your music deserves more than guesses. Test your tracks with a live audience, get insights, and create songs that truly hit—without waiting for a label to notice."
  },
  {
    heading: "Focus on Your Sound",
    subtext: "Get unbiased feedback on your tracks from real listeners. Our public music focus group gives independent artists the insights to make better music, faster."
  },
  {
    heading: "Turn Plays Into Hits",
    subtext: "Every artist can now access the ultimate feedback tool. Join our independent music focus group and create songs that truly resonate with listeners."
  },
  {
    heading: "Your Fans, Your Feedback",
    subtext: "Skip the label, get straight to your audience. Our music focus group gives independent artists the insights they need to craft their next hit."
  },
  {
    heading: "Where Hits Begin",
    subtext: "Refine your tracks with real-time listener feedback. The music industry’s focus group, finally available to every artist, anywhere."
  },
  {
    heading: "Know Your Audience, Perfect Your Sound",
    subtext: "Independent artists can now test songs, gather feedback, and improve before release. Take control of your music’s impact today."
  },
  {
    heading: "The Independent Artist’s Edge",
    subtext: "Get the focus group insights that labels pay millions for—without signing away your freedom. Honest, actionable feedback for every artist."
  },
  {
    heading: "Your Music, No Gatekeepers",
    subtext: "Test, tweak, and triumph. Our public music focus group gives every artist the power to make songs that hit—and fans that notice."
  },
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

export default function LandingBPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Slider Section */}
        <section className="relative h-screen -mt-28 pt-28">
            <Carousel 
                className="w-full h-full"
                plugins={[
                    Autoplay({
                        delay: 5000,
                        stopOnInteraction: true,
                    }),
                ]}
            >
                <CarouselContent>
                    {sliderContent.map((slide, index) => (
                        <CarouselItem key={index}>
                            <div className="relative w-full h-screen flex items-center justify-center text-center text-white p-4">
                                <div className="absolute inset-0 bg-black/50 z-10"></div>
                                <div className="relative z-20 max-w-4xl mx-auto">
                                    <motion.h1 
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.8, ease: "easeInOut" }}
                                        className="font-headline text-4xl md:text-6xl font-extrabold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mb-6 bg-[length:300%_300%] animate-button-gradient"
                                    >
                                        {slide.heading}
                                    </motion.h1>
                                    <motion.p 
                                        key={`sub-${index}`}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
                                        className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
                                    >
                                        {slide.subtext}
                                    </motion.p>
                                    <motion.div
                                        key={`btn-${index}`}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5, delay: 0.4 }}
                                    >
                                        <Button asChild size="lg" className="group">
                                            <Link href="/signup" className="text-base px-8 py-3">
                                                Get Started
                                                <Zap className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 animate-pulse-slow" />
                                            </Link>
                                        </Button>
                                    </motion.div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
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
