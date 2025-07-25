
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Podcast } from "lucide-react";
import Image from "next/image";

const PODCAST_AUDIO_URL = "https://stream.adilo.com/adilo-encoding/e2XTsDTKHxJfxI45/RrlsRnQA/mp3_256k.mp3";

export default function PodcastPage() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <Podcast className="h-8 w-8 text-accent" /> The Focus Group Podcast
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Go behind the scenes and learn the secrets of the music industry. An insider's guide to how major labels turn songs into global hits using the power of focus groups.
          </p>
        </section>

        <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20">
          <CardHeader>
            <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg">
                <Image 
                    src="https://placehold.co/600x300.png" 
                    alt="Podcast cover art" 
                    data-ai-hint="podcast microphone audio"
                    layout="fill"
                    objectFit="cover"
                />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <CardTitle className="font-headline text-xl">Episode 1: The Hit-Making Machine</CardTitle>
            <CardDescription>
                In this inaugural episode, we pull back the curtain on the single most important tool in the modern music industry. Learn why data-driven feedback is no longer optional and how you can apply these principles to your own music.
            </CardDescription>
            <audio controls src={PODCAST_AUDIO_URL} className="w-full mt-4">
              Your browser does not support the audio element.
            </audio>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
