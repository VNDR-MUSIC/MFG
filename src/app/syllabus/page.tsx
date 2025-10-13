
"use client"

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ClipboardList, Milestone, Target, BrainCircuit, Mic, FileVideo, Dna, Briefcase, Gem, FileText, Waypoints, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import {PlaceHolderImages} from "@/lib/placeholder-images";
import {useRef} from "react";
import Autoplay from "embla-carousel-autoplay";

const months = [
    {
        month: 1,
        quarter: 1,
        title: "Discipline & Daily Grind",
        icon: ClipboardList,
        assignments: [
            "Create a daily creative routine (minimum: 1 hour writing/recording daily).",
            "Track your time for 7 days → cut distractions.",
        ],
        activities: [
            "Studio mock session (simulate recording under time pressure).",
            "Journaling emotions before & after creative work.",
        ],
        checkpoint: "Submit a “Week in My Life” breakdown + 1 finished demo track.",
        imageId: "syllabus-discipline"
    },
    {
        month: 2,
        quarter: 1,
        title: "Mindset of a Champion",
        icon: BrainCircuit,
        assignments: [
            "Write a failure journal (document 3 setbacks and what you learned).",
            "Create a vision board (short-term & long-term goals).",
        ],
        activities: [
            "Peer discussion: “Rejection Stories & Comebacks.”",
            "Industry trend analysis (track current top 5 Billboard rap songs).",
        ],
        checkpoint: "Present your 1-year and 5-year career map.",
        imageId: "syllabus-mindset"
    },
    {
        month: 3,
        quarter: 1,
        title: "Communication & Networking",
        icon: Mic,
        assignments: [
            "Record a 60-second self-introduction video (as if meeting an A&R).",
            "Roleplay contract negotiation with a classmate or coach.",
        ],
        activities: [
            "Networking challenge: DM 5 artists/producers with genuine value.",
            "Podcast/interview simulation.",
        ],
        checkpoint: "Deliver a mock “interview performance.”",
        imageId: "syllabus-communication"
    },
    {
        month: 4,
        quarter: 2,
        title: "Financial Game for Artists",
        icon: FileText,
        assignments: [
            "Build a budget for a single release (recording, promo, distribution).",
            "Research your royalty splits (BMI/ASCAP, publishing rights).",
        ],
        activities: [
            "Run a mock $5K budget for a tour or project.",
            "Case study: “Artist who went broke vs. artist who built wealth.”",
        ],
        checkpoint: "Submit your first “Artist Financial Plan.”",
        imageId: "syllabus-financial"
    },
    {
        month: 5,
        quarter: 2,
        title: "Branding & Career Moves",
        icon: Target,
        assignments: [
            "Design a personal brand statement (what you stand for).",
            "Create a brand moodboard (colors, visuals, fashion, tone).",
        ],
        activities: [
            "IG/TikTok profile audit (fix weak spots).",
            "Mock networking event (practice pitching yourself).",
        ],
        checkpoint: "Submit your brand guide + one piece of branded content.",
        imageId: "syllabus-branding"
    },
    {
        month: 6,
        quarter: 2,
        title: "Digital Mastery",
        icon: Waypoints,
        assignments: [
            "Launch or upgrade your Spotify for Artists + YouTube channel.",
            "Post 3 pieces of short-form content weekly for a month.",
        ],
        activities: [
            "Algorithm analysis: Study viral TikTok songs.",
            "Analytics workshop (track your own engagement).",
        ],
        checkpoint: "Submit growth report (followers, streams, engagement).",
        imageId: "syllabus-digital"
    },
    {
        month: 7,
        quarter: 3,
        title: "Creativity on Demand",
        icon: BrainCircuit,
        assignments: [
            "Write/record 3 full songs in 7 days.",
            "Weekly freestyle drills (record & critique yourself).",
        ],
        activities: [
            "Genre flip challenge (turn trap into R&B, etc.).",
            "“Copy then Flip” exercise (study a hit song & make your version).",
        ],
        checkpoint: "Submit a 3-track mini EP.",
        imageId: "syllabus-creativity"
    },
    {
        month: 8,
        quarter: 3,
        title: "Health & Performance",
        icon: FileVideo,
        assignments: [
            "Build a fitness & diet plan tailored for artists.",
            "Daily vocal warm-ups (track progress).",
        ],
        activities: [
            "Live performance simulation (record yourself).",
            "Meditation or breathing workshops.",
        ],
        checkpoint: "Submit performance video (song performed live).",
        imageId: "syllabus-health"
    },
    {
        month: 9,
        quarter: 3,
        title: "Culture & Leadership",
        icon: Dna,
        assignments: [
            "Write a song with a cultural/social theme.",
            "Research global crossover markets (Afrobeats, Latin trap, K-pop).",
        ],
        activities: [
            "Community service/mentorship project.",
            "Debate: “Culture vs. Commerce in Music.”",
        ],
        checkpoint: "Deliver cultural impact plan + themed single.",
        imageId: "syllabus-culture"
    },
    {
        month: 10,
        quarter: 4,
        title: "Lifelong Learning & Reinvention",
        icon: Gem,
        assignments: [
            "Research & present next 5-year industry predictions.",
            "Learn one new skill (production, engineering, business).",
        ],
        activities: [
            "Masterclass swap (students teach each other).",
            "Trend analysis of past 3 years.",
        ],
        checkpoint: "Submit a reinvention strategy for your sound/brand.",
        imageId: "syllabus-learning"
    },
    {
        month: 11,
        quarter: 4,
        title: "Career Expansion",
        icon: Briefcase,
        assignments: [
            "Build a business plan (clothing line, label, media, tech).",
            "Draft a team structure (manager, booking agent, PR).",
        ],
        activities: [
            "Case study: Jay-Z, Diddy, or Drake’s business moves.",
            "Mock pitch to investors/sponsors.",
        ],
        checkpoint: "Submit full business pitch deck.",
        imageId: "syllabus-expansion"
    },
    {
        month: 12,
        quarter: 4,
        title: "Legacy & Longevity",
        icon: Milestone,
        assignments: [
            "Write your legacy statement (what you want to be remembered for).",
            "Archive & organize your catalog (songs, beats, videos).",
        ],
        activities: [
            "Public graduation showcase (performance + brand reveal).",
            "Reflection session with peers.",
        ],
        checkpoint: "Submit legacy plan + 10-year strategy.",
        imageId: "syllabus-legacy"
    },
];

const getImageData = (id: string) => {
    const imageData = PlaceHolderImages.find(img => img.id === id);
    if (!imageData) {
        return {
            image: "https://picsum.photos/seed/placeholder/1920/1080",
            imageHint: "placeholder image"
        }
    }
    return {
        image: imageData.imageUrl,
        imageHint: imageData.imageHint
    }
}


export default function SyllabusPage() {
    const plugin = useRef(
      Autoplay({ delay: 5000, stopOnInteraction: true })
    )

    return (
        <div className="relative min-h-screen flex flex-col">
            <div className="container mx-auto px-4 py-12 z-20">
                <section className="text-center mb-16 max-w-4xl mx-auto">
                    <Badge variant="accent" className="mb-4 text-sm">THE COMPLETE 12-MONTH ROADMAP</Badge>
                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4 text-white">
                        Music & Entertainment Success Syllabus
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                        A year-long, actionable blueprint for building a sustainable and profitable career in the music industry. This is your path from artist to entrepreneur.
                    </p>
                </section>
            </div>
            
            <Carousel 
                className="w-full max-w-7xl mx-auto z-20 flex-grow"
                plugins={[plugin.current]}
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
            >
                <CarouselContent>
                    {months.map((m) => {
                        const { image, imageHint } = getImageData(m.imageId);
                        return (
                            <CarouselItem key={m.month}>
                                <div className="p-1">
                                    <div className="relative aspect-video overflow-hidden rounded-lg">
                                        <Image src={image} alt={m.title} fill className="object-cover" data-ai-hint={imageHint} />
                                        <div className="absolute inset-0 bg-black/50" />

                                        <div className="absolute inset-0 flex items-center justify-center p-6">
                                            <Card className="bg-card/80 backdrop-blur-sm max-w-2xl w-full">
                                                <CardHeader>
                                                    <div className="flex items-center gap-4 mb-2">
                                                        <div className="bg-primary/20 border border-primary/50 rounded-lg p-3">
                                                            <m.icon className="w-6 h-6 text-primary"/>
                                                        </div>
                                                        <div>
                                                            <CardDescription>Month {m.month} (Quarter {m.quarter})</CardDescription>
                                                            <CardTitle className="text-2xl font-headline">{m.title}</CardTitle>
                                                        </div>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="space-y-4">
                                                    <div>
                                                        <h4 className="font-semibold text-sm tracking-wider uppercase text-muted-foreground mb-2">Assignments</h4>
                                                        <ul className="space-y-2">
                                                            {m.assignments.map((a, i) => (
                                                                <li key={i} className="flex items-start gap-2">
                                                                    <Check className="w-4 h-4 mt-1 text-accent flex-shrink-0"/>
                                                                    <span className="text-sm">{a}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className="bg-muted/50 p-4 rounded-lg">
                                                        <h4 className="font-semibold text-sm tracking-wider uppercase text-muted-foreground mb-2 flex items-center">
                                                            <Milestone className="w-4 h-4 mr-2"/>
                                                            Checkpoint
                                                        </h4>
                                                        <p className="font-medium text-primary-foreground/90 text-sm">{m.checkpoint}</p>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        )
                    })}
                </CarouselContent>
                <CarouselPrevious className="z-30 left-[-50px] text-white" />
                <CarouselNext className="z-30 right-[-50px] text-white" />
            </Carousel>
            
            <div className="absolute inset-0 z-0">
                <Image src={getImageData("hero-artist-stage").image} alt="Background" fill className="object-cover" />
                <div className="absolute inset-0 bg-black/70" />
            </div>
             <section className="container mx-auto px-4 py-12 z-20 mt-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold tracking-tight mb-4 text-white">
                    Ready to Build Your Empire?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                    You've seen the blueprint. Now it's time to take action. Enroll now and start your journey from artist to industry powerhouse.
                </p>
                <Button asChild size="lg">
                    <Link href="/apply">
                        Join the Uprising <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </section>
        </div>
    );
}

    

    
