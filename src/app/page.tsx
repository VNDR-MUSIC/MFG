'use client';

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow relative flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="Abstract music background"
            data-ai-hint="abstract music"
            layout="fill"
            objectFit="cover"
            quality={80}
            priority
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 md:p-8 max-w-3xl mx-auto">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-6 animate-fade-in-down">
            AudioFocus
          </h1>
          <p className="text-xl md:text-2xl text-foreground mb-10 max-w-xl animate-fade-in-up">
            Unlock Your Music's Potential with Data-Driven Insights and AI-Powered Feedback.
          </p>
          <Button asChild size="lg" className="animate-fade-in-up animation-delay-300 group">
            <Link href="/signup" className="text-lg px-8 py-4">
              Join the Beta
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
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
