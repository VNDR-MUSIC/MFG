
"use client"

import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import { courses } from "@/lib/courses";
import { Course } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Music, Users, BookOpen, DollarSign, BarChart, FileText, Target } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";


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
        cta1_text: "Enroll Now",
        cta1_link: "/membership",
        cta2_text: "Explore Curriculum",
        cta2_link: "/curriculum",
        animation: {
            subheadline: "animate-slide-in-from-left",
            headline: "animate-slide-in-from-right",
        }
    },
    {
        id: "hero-slide-2",
        imageId: "roadmap-background",
        headline: "From Artist to Empire Builder.",
        subheadline: "This isn't just another music course. It's a system designed to rewire your entire approach to the industry.",
        cta1_text: "View the Roadmap",
        cta1_link: "/roadmap",
        cta2_text: "See the Syllabus",
        cta2_link: "/syllabus",
        animation: {
            subheadline: "animate-in fade-in duration-1000",
            headline: "animate-in fade-in duration-1000",
        }
    },
    {
        id: "hero-slide-3",
        imageId: "course-legacy-code",
        headline: "Your Music is an Asset. Your Career is a Business.",
        subheadline: "Learn to master copyright, negotiate like a pro, and build a lasting legacy with a diversified revenue stream.",
        cta1_text: "See the Tools",
        cta1_link: "/tools/contract-analyzer",
        cta2_text: "Join the Uprising",
        cta2_link: "/membership",
        animation: {
            subheadline: "animate-fade-and-scale",
            headline: "animate-fade-and-scale",
        }
    }
]

const featureCards = [
    {
        icon: FileText,
        title: "Contract Analysis",
        description: "AI-powered tools to deconstruct legal jargon and find predatory clauses.",
    },
    {
        icon: BarChart,
        title: "Social Media Analysis",
        description: "Predict the impact of your posts and align them with your brand persona.",
    },
    {
        icon: DollarSign,
        title: "Revenue Diversification",
        description: "Learn to build multiple income streams beyond just streaming.",
    },
    {
        icon: BookOpen,
        title: "Full Curriculum Access",
        description: "Gain access to all courses covering every aspect of the music industry.",
    },
    {
        icon: Users,
        title: "Exclusive Network",
        description: "Connect with a vetted community of artists, producers, and industry pros.",
    },
    {
        icon: Target,
        title: "Personalized Roadmap",
        description: "Follow a year-long syllabus designed for sustainable career growth.",
    },
    {
        icon: Music,
        title: "Direct Distribution",
        description: "Master D2C sales and bypass traditional distribution gatekeepers.",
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


export default function Home() {
    const plugin = useRef(
      Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
    )

  const coursesByQuarter = courses.reduce((acc, course) => {
    (acc[course.quarter] = acc[course.quarter] || []).push(course);
    return acc;
  }, {} as Record<number, Course[]>);

  return (
    <div>
        <section className="relative w-full h-[80vh] min-h-[600px] text-white">
            <Carousel
                plugins={[plugin.current]}
                className="w-full h-full"
                opts={{ loop: true }}
            >
                <CarouselContent className="h-full">
                    {heroSlides.map(slide => {
                        const { image, imageHint } = getImageData(slide.imageId);
                        return (
                            <CarouselItem key={slide.id} className="h-full">
                                <div className="relative w-full h-full">
                                    <Image
                                        src={image}
                                        alt={slide.headline}
                                        fill
                                        className="object-cover"
                                        priority
                                        data-ai-hint={imageHint}
                                    />
                                    <div className="absolute inset-0 bg-black/60" />
                                    <div className="relative z-10 h-full flex flex-col justify-center items-center px-4">
                                        <div className="container mx-auto">
                                            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                                                <div className={cn("text-left", slide.animation.subheadline)}>
                                                    <p className="text-lg md:text-xl text-muted-foreground max-w-md">
                                                        {slide.subheadline}
                                                    </p>
                                                </div>
                                                <div className="relative flex justify-end">
                                                    <div className="hidden md:block absolute top-0 bottom-0 -left-4 w-px bg-accent/50"></div>
                                                    <h1 className={cn("text-4xl md:text-5xl font-headline font-bold tracking-tight text-right max-w-md", slide.animation.headline)}>
                                                        {slide.headline}
                                                    </h1>
                                                </div>
                                            </div>
                                            <div className="mt-12 flex justify-center gap-4 animate-in fade-in-50 duration-1000">
                                                <Button size="lg" asChild>
                                                    <Link href={slide.cta1_link}>{slide.cta1_text} <ArrowRight className="ml-2" /></Link>

                                                </Button>
                                                <Button size="lg" variant="outline" asChild>
                                                    <Link href={slide.cta2_link}>{slide.cta2_text}</Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        )
                    })}
                </CarouselContent>
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
                    <CarouselPrevious className="relative translate-x-[-20px]"/>
                    <CarouselNext className="relative translate-x-[20px]"/>
                </div>
            </Carousel>
        </section>

        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <Carousel
                     opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {featureCards.map((feature, index) => (
                            <CarouselItem key={index} className="pl-4 md:basis-1/3 lg:basis-1/5">
                                <div className="p-1">
                                    <div className="animated-gradient-border h-full">
                                        <div className="p-6 bg-card/80 backdrop-blur-sm rounded-lg h-full flex flex-col items-center text-center">
                                            <div className="p-3 rounded-md bg-primary/10 border border-primary/20 mb-4">
                                                <feature.icon className="w-8 h-8 text-primary"/>
                                            </div>
                                            <h3 className="text-lg font-headline font-semibold mb-2">{feature.title}</h3>
                                            <p className="text-sm text-muted-foreground flex-grow">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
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
