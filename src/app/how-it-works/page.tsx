
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Headphones, Mic } from "lucide-react";
import Link from "next/link";

export default function HowItWorksHubPage() {
  return (
    <AppLayout>
      <div className="space-y-12">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mb-4 bg-[length:300%_300%] animate-button-gradient">
            Two Sides of the Same Hit Record
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're creating the music or shaping it with your feedback, you're part of the new music economy. Choose your path to get started.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300 flex flex-col group hover:-translate-y-2">
                <CardHeader className="text-center">
                    <div className="mx-auto p-4 bg-primary/10 rounded-full w-fit mb-4">
                        <Mic className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">For Artists</CardTitle>
                    <CardDescription>Turn your raw talent into a market-tested hit. Get the data and insights you need to release with confidence.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow"></CardContent>
                <CardFooter>
                    <Button asChild className="w-full group-hover:scale-105 transition-transform">
                        <Link href="/how-it-works/artist">
                            See How It Works for Artists <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>

            <Card className="bg-card/80 shadow-2xl shadow-accent/10 border-border/20 hover:border-accent/50 hover:shadow-accent/20 transition-all duration-300 flex flex-col group hover:-translate-y-2">
                <CardHeader className="text-center">
                    <div className="mx-auto p-4 bg-accent/10 rounded-full w-fit mb-4">
                        <Headphones className="h-8 w-8 text-accent" />
                    </div>
                    <CardTitle className="font-headline text-2xl">For Listeners</CardTitle>
                    <CardDescription>Your taste has value. Get paid to discover new music and help artists shape their next masterpiece.</CardDescription>
                </CardHeader>
                 <CardContent className="flex-grow"></CardContent>
                <CardFooter>
                     <Button asChild variant="secondary" className="w-full group-hover:scale-105 transition-transform">
                        <Link href="/how-it-works/listener">
                            See How It Works for Listeners <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </section>
      </div>
    </AppLayout>
  );
}
