
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Headphones, Mic } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SignupHubPage() {
  return (
    <AppLayout>
      <div className="space-y-12">
        <motion.section 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mb-4 bg-[length:300%_300%] animate-button-gradient">
            Join the New Music Economy
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Are you here to create the next hit, or to discover it? Choose your path to get started.
          </p>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
            <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300 flex flex-col group hover:-translate-y-2">
                <CardHeader className="text-center">
                    <div className="mx-auto p-4 bg-primary/10 rounded-full w-fit mb-4">
                        <Mic className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">I'm an Artist</CardTitle>
                    <CardDescription>Submit your songs for data-driven feedback and market analysis.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    <ul className="text-sm text-muted-foreground space-y-2 text-left">
                        <li className="flex items-center gap-2">✓ Get professional AI critiques.</li>
                        <li className="flex items-center gap-2">✓ Access real listener focus groups.</li>
                        <li className="flex items-center gap-2">✓ Release your music with confidence.</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full group-hover:scale-105 transition-transform">
                        <Link href="/signup/artist">
                            Create Artist Account <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>

            <Card className="bg-card/80 shadow-2xl shadow-accent/10 border-border/20 hover:border-accent/50 hover:shadow-accent/20 transition-all duration-300 flex flex-col group hover:-translate-y-2">
                <CardHeader className="text-center">
                    <div className="mx-auto p-4 bg-accent/10 rounded-full w-fit mb-4">
                        <Headphones className="h-8 w-8 text-accent" />
                    </div>
                    <CardTitle className="font-headline text-2xl">I'm a Listener</CardTitle>
                    <CardDescription>Get paid to discover new music and share your valuable opinion.</CardDescription>
                </CardHeader>
                 <CardContent className="flex-grow">
                    <ul className="text-sm text-muted-foreground space-y-2 text-left">
                        <li className="flex items-center gap-2">✓ Listen to exclusive new tracks.</li>
                        <li className="flex items-center gap-2">✓ Shape the future of music.</li>
                        <li className="flex items-center gap-2">✓ Earn VSD tokens for your feedback.</li>
                    </ul>
                 </CardContent>
                <CardFooter>
                     <Button asChild variant="secondary" className="w-full group-hover:scale-105 transition-transform">
                        <Link href="/signup/listener">
                            Create Listener Account <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </motion.section>
      </div>
    </AppLayout>
  );
}
