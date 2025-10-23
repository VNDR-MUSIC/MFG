
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, UploadCloud, Users, MessageSquareText, Sparkles, Award, BarChart3, TrendingUp, Target, Lightbulb } from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Streams', gutFeeling: 12000, dataDriven: 85000 },
  { name: 'Playlists', gutFeeling: 15, dataDriven: 150 },
  { name: 'Saves', gutFeeling: 500, dataDriven: 9000 },
];

const artistJourneySteps = [
  {
    icon: UploadCloud,
    title: "Upload Your Track",
    description: "Securely submit your song and choose your feedback package. This is the first step to replacing guesswork with data."
  },
  {
    icon: Users,
    title: "Reach Your Target Audience",
    description: "Your song is sent to a curated panel of listeners whose tastes match your genre for authentic, unbiased feedback."
  },
  {
    icon: MessageSquareText,
    title: "Receive Structured Feedback",
    description: "Get detailed comments on everything from the mix and melody to marketability and emotional impact."
  },
  {
    icon: Sparkles,
    title: "Unlock AI-Powered Insights",
    description: "Our analysis engine synthesizes all feedback into a clear, executive-level summary, highlighting key trends and actionable advice."
  },
  {
    icon: Award,
    title: "Release with Confidence",
    description: "Use the data to refine your music, connect with your audience, and launch a market-tested hit."
  }
];

export default function ArtistHowItWorksPage() {

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
            },
        },
    };

  return (
    <AppLayout>
      <div className="space-y-24 md:space-y-32">
        {/* Hero Section */}
        <section className="text-center">
            <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="font-headline text-4xl md:text-6xl font-extrabold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mb-6 bg-[length:300%_300%] animate-button-gradient"
            >
                Stop Guessing. Start Knowing.
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto"
            >
                Leverage the same data-driven tools used by major labels to de-risk your releases and turn your creative vision into a commercial success.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <Button asChild size="lg" className="group">
                    <Link href="/signup?role=artist" className="text-base px-8 py-3">
                        Submit Your First Song
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </motion.div>
        </section>

        {/* The Journey Section */}
        <section>
            <div className="text-center mb-12 md:mb-16">
                <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Your Journey to a Hit Record</h2>
                <p className="text-base text-muted-foreground max-w-2xl mx-auto">A simple, powerful process to transform your track from a demo into a data-backed release.</p>
            </div>
            <motion.div 
                className="relative"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border/40 hidden md:block" aria-hidden="true"></div>
                {artistJourneySteps.map((step, index) => (
                     <motion.div 
                        key={index} 
                        className="flex md:items-center mb-8 md:mb-0"
                        variants={itemVariants}
                    >
                        <div className={`flex flex-col md:flex-row items-center w-full md:w-1/2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left md:ml-auto'}`}>
                             <div className={`p-4 bg-card rounded-full border-2 border-primary/50 shadow-lg shadow-primary/20 order-1 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                                <step.icon className="h-8 w-8 text-primary" />
                            </div>
                            <div className={`p-6 order-2 ${index % 2 === 0 ? 'md:order-1 md:pr-12' : 'md:order-2 md:pl-12'}`}>
                                <h3 className="font-headline text-xl font-bold text-foreground mb-2">{step.title}</h3>
                                <p className="text-muted-foreground text-sm">{step.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>

        {/* Data vs. Guesswork Section */}
        <section>
            <div className="text-center mb-12 md:mb-16">
                <h2 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-4 bg-[length:300%_300%] animate-button-gradient">
                    Data Trumps Guesswork. Every Time.
                </h2>
                <p className="text-base text-muted-foreground max-w-3xl mx-auto">
                    See the potential impact. Here’s an illustrative comparison of a release based on gut feeling versus one refined with focus group data.
                </p>
            </div>
            <Card className="bg-card/80 p-6 md:p-8">
                 <h3 className="font-headline text-xl font-semibold mb-6 text-center">Release Performance: Data-Driven vs. Gut Feeling</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <RechartsTooltip
                            cursor={{ fill: 'hsl(var(--muted))' }}
                            contentStyle={{
                                backgroundColor: 'hsl(var(--background))',
                                borderColor: 'hsl(var(--border))',
                                borderRadius: 'var(--radius)',
                            }}
                        />
                        <Bar dataKey="gutFeeling" fill="hsl(var(--muted))" name="Gut Feeling" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="dataDriven" fill="hsl(var(--primary))" name="Data-Driven" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </Card>
        </section>
        
        {/* Core Benefits Section */}
         <section>
            <motion.div 
                className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.div variants={itemVariants}>
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                        <Target className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-headline text-xl font-bold text-foreground mb-2">Know It's a Hit—Before Release</h3>
                    <p className="text-muted-foreground text-sm">Test your tracks with a real audience to find out what works and fix what doesn’t before you spend a dime on promotion.</p>
                </motion.div>
                <motion.div variants={itemVariants}>
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                        <TrendingUp className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-headline text-xl font-bold text-foreground mb-2">Major Label Insights, Indie Budget</h3>
                    <p className="text-muted-foreground text-sm">Access the same data-driven feedback process used by top A&R executives to level the playing field and compete with the best.</p>
                </motion.div>
                 <motion.div variants={itemVariants}>
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                        <Lightbulb className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-headline text-xl font-bold text-foreground mb-2">Clear, Actionable Summaries</h3>
                    <p className="text-muted-foreground text-sm">Don't drown in comments. Our AI engine analyzes all feedback and delivers a clear, executive-level summary in seconds.</p>
                </motion.div>
            </motion.div>
        </section>

        {/* Final CTA */}
        <section className="text-center bg-card p-10 rounded-lg shadow-2xl shadow-primary/20">
             <h2 className="font-headline text-2xl font-bold text-primary mb-4">Ready to Level Up Your Music?</h2>
             <p className="text-muted-foreground mb-8 max-w-xl mx-auto text-sm">Join the artists who are choosing data over doubt. Create your free account and get the insights you need for your next release.</p>
             <Button asChild size="lg">
                <Link href="/pricing">View Plans & Submit a Song</Link>
            </Button>
        </section>

      </div>
    </AppLayout>
  );
}
