

"use client"

import { useRef, useState, useEffect, useCallback } from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { courses } from "@/lib/courses";
import { Course } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Music, Users, BookOpen, DollarSign, BarChart, FileText, Target } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";


const getImageData = (id: string) => {
    const imageData = PlaceHolderImages.find(img => img.id === id);
    if (!imageData) {
        return {
            image: "https://picsum.photos/seed/placeholder/600/400",
            imageHint: "placeholder image"
        }
    }
    return {
        image: imageData.imageUrl,
        imageHint: imageData.imageHint
    }
}

const heroSlides = [
    {
        id: "hero-slide-1",
        imageId: "hero-artist-stage",
        headline: "Don't Just Survive the Music Industry. Conquer It.",
        subheadline: "Arming independent artists with the bare-knuckle truth, forbidden industry knowledge, and underground tools to build an empire.",
        cta_text: "Explore the Syllabus",
        cta_link: "/syllabus",
    },
    {
        id: "hero-slide-2",
        imageId: "roadmap-background",
        headline: "From Artist to Empire Builder.",
        subheadline: "This isn't just another music course. It's a system designed to rewire your entire approach to the industry.",
        cta_text: "View the Roadmap",
        cta_link: "/roadmap",
    },
    {
        id: "hero-slide-3",
        imageId: "course-legacy-code",
        headline: "Your Music is an Asset. Your Career is a Business.",
        subheadline: "Learn to master copyright, negotiate like a pro, and build a lasting legacy with a diversified revenue stream.",
        cta_text: "See the Tools",
        cta_link: "/tools/contract-analyzer",
    },
    {
        id: "hero-slide-4",
        imageId: "hero-production",
        headline: "Unlock Hidden Revenue Streams.",
        subheadline: "Discover unconventional ways to monetize your music beyond streaming, from sync licensing to D2C sales.",
        cta_text: "Monetize the Shadows",
        cta_link: "/curriculum/monetize-the-shadows",
    },
    {
        id: "hero-slide-5",
        imageId: "hero-networking",
        headline: "Infiltrate the Inner Circle.",
        subheadline: "Gain access to the rooms where decisions are made. Learn the art of networking that gets you deals, not just handshakes.",
        cta_text: "Get Your Ghost Key",
        cta_link: "/curriculum/the-ghost-key",
    },
    {
        id: "hero-slide-6",
        imageId: "hero-crowd",
        headline: "Build a Cult Following.",
        subheadline: "Stop chasing passive listeners. Learn the psychological triggers that turn casual fans into a loyal, paying community.",
        cta_text: "Override the Algorithm",
        cta_link: "/curriculum/algorithm-override",
    },
    {
        id: "hero-slide-7",
        imageId: "hero-studio-vibe",
        headline: "The Underground Awaits.",
        subheadline: "Your induction into the world of artistic independence starts now. Stop playing their game. Start building your own.",
        cta_text: "Join the Uprising",
        cta_link: "/membership",
    }
];

const featureCards = [
    {
        icon: FileText,
        title: "Contract Analysis",
        description: "AI-powered tools to deconstruct legal jargon and find predatory clauses.",
        imageId: "feature-contract"
    },
    {
        icon: BarChart,
        title: "Social Media Analysis",
        description: "Predict the impact of your posts and align them with your brand persona.",
        imageId: "feature-social"
    },
    {
        icon: DollarSign,
        title: "Revenue Diversification",
        description: "Learn to build multiple income streams beyond just streaming.",
        imageId: "feature-revenue"
    },
    {
        icon: BookOpen,
        title: "Full Curriculum Access",
        description: "Gain access to all courses covering every aspect of the music industry.",
        imageId: "feature-curriculum"
    },
    {
        icon: Users,
        title: "Exclusive Network",
        description: "Connect with a vetted community of artists, producers, and industry pros.",
        imageId: "feature-network"
    },
    {
        icon: Target,
        title: "Personalized Roadmap",
        description: "Follow a year-long syllabus designed for sustainable career growth.",
        imageId: "feature-roadmap"
    },
    {
        icon: Music,
        title: "Direct Distribution",
        description: "Master D2C sales and bypass traditional distribution gatekeepers.",
        imageId: "feature-distribution"
    }
]


const testimonials = [
    {
        quote: "This wasn't a course, it was a career overhaul. I went from begging for playlist spots to owning my distribution. Game-changer.",
        name: "Alex 'Glitch' Rivera",
        title: "Independent Producer"
    },
    {
        quote: "The contract negotiation module alone was worth the price. I just renegotiated my publishing deal and saved thousands. I finally feel in control.",
        name: "Jasmine 'Jazzy' Chen",
        title: "Singer/Songwriter"
    },
    {
        quote: "I used to think marketing was spamming my links everywhere. Now I have a real strategy. My engagement is up 300% and I'm actually selling merch.",
        name: "Kenny 'K-Roc' Washington",
        title: "Rapper & Entrepreneur"
    }
]

const DotButton = (props: { selected: boolean; onClick: () => void }) => {
    const { selected, onClick } = props;
    return (
        <button
            className={cn(
                "h-2 w-2 rounded-full transition-all duration-300",
                selected ? "w-4 bg-primary" : "bg-muted-foreground/50"
            )}
            type="button"
            onClick={onClick}
        />
    );
};

export default function Home() {
  const coursesByQuarter = courses.reduce((acc, course) => {
    (acc[course.quarter] = acc[course.quarter] || []).push(course);
    return acc;
  }, {} as Record<number, Course[]>);
  
  const plugins = useRef([
      Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }),
      Fade()
    ]);
    
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!api) {
            return;
        }
        setCurrent(api.selectedScrollSnap());
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap());
        });
    }, [api]);

    const scrollTo = useCallback((index: number) => {
        api?.scrollTo(index);
    }, [api]);

  return (
    <div>
        <section className="relative w-full h-screen text-white">
            <Carousel
                setApi={setApi}
                plugins={plugins.current}
                className="w-full h-full embla-fade"
                opts={{ loop: true }}
            >
                <CarouselContent className="h-full">
                    {heroSlides.map(slide => {
                        const { image, imageHint } = getImageData(slide.imageId);
                        return (
                             <CarouselItem key={slide.id} className="h-full">
                                <div className="w-full h-full">
                                    <Image
                                        src={image}
                                        alt={slide.headline}
                                        fill
                                        className="object-cover"
                                        priority
                                        data-ai-hint={imageHint}
                                    />
                                    <div className="absolute inset-0 bg-black/60" />
                                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                                        <div className="container mx-auto px-4 max-w-5xl">
                                            <div className="flex items-center justify-center space-x-6">
                                                <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight text-left max-w-md">
                                                    {slide.headline}
                                                </h1>
                                                <span className="text-4xl font-headline text-primary">•</span>
                                                <p className="text-xl md:text-2xl text-muted-foreground text-right max-w-md">
                                                    {slide.subheadline}
                                                </p>
                                            </div>
                                            <Button size="lg" asChild className="mt-8">
                                                <Link href={slide.cta_link}>{slide.cta_text} <ArrowRight className="ml-2" /></Link>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        )
                    })}
                </CarouselContent>
            </Carousel>
             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {heroSlides.map((_, index) => (
                    <DotButton
                        key={index}
                        selected={index === current}
                        onClick={() => scrollTo(index)}
                    />
                ))}
            </div>
        </section>
        
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                 <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    plugins={[
                        Autoplay({
                          delay: 2000,
                        }),
                      ]}
                    className="w-full"
                >
                    <CarouselContent className="-ml-0">
                        {[...featureCards, ...featureCards].map((feature, index) => {
                            const { image, imageHint } = getImageData(feature.imageId);
                            return (
                            <CarouselItem key={index} className="basis-full md:basis-1/2 lg:basis-1/3 p-0">
                                <div className="h-full p-1">
                                    <div className="group relative h-full overflow-hidden rounded-lg">
                                        <Image
                                            src={image}
                                            alt={feature.title}
                                            fill
                                            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                            data-ai-hint={imageHint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
                                        <div className="relative h-full flex flex-col justify-end p-6 text-white">
                                            <div className="p-3 rounded-md bg-primary/20 border border-primary/30 mb-4 w-fit">
                                                <feature.icon className="w-8 h-8 text-primary"/>
                                            </div>
                                            <h3 className="text-xl font-headline font-semibold mb-2">{feature.title}</h3>
                                            <p className="text-sm text-primary-foreground/80 flex-grow">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        )})}
                    </CarouselContent>
                </Carousel>
            </div>
        </section>

        <div className="container mx-auto px-4 py-12">
            <section className="mb-20 scroll-mt-20">
                <div className="mb-10 text-center">
                    <Badge variant="accent" className="text-sm mb-4">Year-Long Operation: Deconstructing the Machine</Badge>
                </div>
                {Object.entries(coursesByQuarter).slice(0,1).map(([quarter, quarterCourses]) => {
                const quarterInfo = {
                    title: "First Quarter Preview",
                    objective: "Master the fundamentals of ownership, protection, and hidden revenue streams in your first three months."
                };
                return (
                    <div key={quarter} className="mb-16">
                    <div className="mb-10 text-center">
                        <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2">{quarterInfo.title}</h2>
                        <p className="text-md md:text-lg text-muted-foreground max-w-2xl mx-auto">{quarterInfo.objective}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {quarterCourses.map((course) => (
                        <Link href={`/curriculum/${course.id}`} key={course.id} className="animated-gradient-border group">
                            <Card className="bg-card/80 backdrop-blur-sm h-full flex flex-col overflow-hidden text-left">
                            <CardHeader className="relative p-0">
                                <Image
                                src={course.image}
                                alt={course.title}
                                width={600}
                                height={400}
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                data-ai-hint={course.imageHint}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-4">
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary/20 border border-primary/50 rounded-lg p-2">
                                    <course.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                    <Badge variant="secondary" className="mb-1">{course.duration}</Badge>
                                    <CardTitle className="text-xl font-headline text-primary-foreground">{course.title}</CardTitle>
                                    </div>
                                </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6 flex-grow flex flex-col">
                                <CardDescription className="mb-4 flex-grow">{course.purpose}</CardDescription>
                                <div className="space-y-2 text-sm">
                                {course.keyLearnings.slice(0, 2).map((learning, i) => (
                                    <div key={i} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                    <span className="text-muted-foreground">{learning}</span>
                                    </div>
                                ))}
                                </div>
                            </CardContent>
                            </Card>
                        </Link>
                        ))}
                    </div>
                     <div className="text-center mt-12">
                        <Button asChild variant="outline">
                            <Link href="/curriculum">View Full Curriculum <ArrowRight className="ml-2" /></Link>
                        </Button>
                    </div>
                    </div>
                )
                })}
            </section>

            <section className="mb-20 scroll-mt-20 text-center">
                <h2 className="text-3xl md:text-4xl font-headline font-bold mb-10">From the Underground</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, i) => (
                        <div key={i} className="animated-gradient-border">
                        <Card className="bg-card/80 backdrop-blur-sm h-full flex flex-col justify-center text-left p-6">
                            <blockquote className="text-lg italic text-foreground/80 mb-4">
                                &ldquo;{testimonial.quote}&rdquo;
                            </blockquote>
                            <div className="mt-auto">
                                <p className="font-semibold font-headline">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </div>
                        </Card>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    </div>
  );
}

    