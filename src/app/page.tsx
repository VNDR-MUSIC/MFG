import { courses } from "@/lib/courses";
import { Course } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const quarterHeadlines = {
  1: {
    title: "Quarter 1: Seizing Control & Owning Your Empire",
    objective: "Uncover the hidden levers of power, protect your assets from vultures, and navigate the terrain of ownership."
  },
  2: {
    title: "Quarter 2: Guerrilla Warfare & Cultivating Your Following",
    objective: "Deploy unconventional marketing tactics, exploit algorithm loopholes, and build a cult-like following."
  },
  3: {
    title: "Quarter 3: Navigating the Underbelly & Evading the Traps",
    objective: "Learn the dark psychology of the music business, sidestep the scams, and speak the unspoken codes."
  },
  4: {
    title: "Quarter 4: Building Your Empire & Securing Your Legacy",
    objective: "Create long-term wealth, secure ownership, and build a brand that outlives you."
  }
};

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
  const coursesByQuarter = courses.reduce((acc, course) => {
    (acc[course.quarter] = acc[course.quarter] || []).push(course);
    return acc;
  }, {} as Record<number, Course[]>);

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Don't Just Survive the Music Industry. Conquer It.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Arming independent artists with the bare-knuckle truth, forbidden industry knowledge, and underground tools to build an empire.
        </p>
        <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
                <Link href="/membership">Enroll Now <ArrowRight className="ml-2" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="/curriculum">Explore Curriculum</Link>
            </Button>
        </div>
      </section>
      
      <section className="mb-20 scroll-mt-20">
        <div className="mb-10 text-center">
            <Badge variant="accent" className="text-sm mb-4">Year-Long Operation: Deconstructing the Machine</Badge>
        </div>
        {Object.entries(coursesByQuarter).map(([quarter, quarterCourses]) => {
          const quarterInfo = quarterHeadlines[parseInt(quarter) as keyof typeof quarterHeadlines];
          return (
            <div key={quarter} className="mb-16">
              <div className="mb-10 text-center">
                <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2">{quarterInfo.title}</h2>
                <p className="text-md md:text-lg text-muted-foreground max-w-2xl mx-auto">{quarterInfo.objective}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {quarterCourses.map((course) => (
                  <Link href={`/curriculum/${course.id}`} key={course.id} className="animated-gradient-border group">
                    <Card className="bg-card/80 dark:bg-card/80 backdrop-blur-sm h-full flex flex-col overflow-hidden text-left">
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
            </div>
          )
        })}
      </section>

      <section className="mb-20 scroll-mt-20 text-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-10">From the Underground</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, i) => (
                <div key={i} className="animated-gradient-border">
                  <Card className="bg-card/80 dark:bg-card/80 backdrop-blur-sm h-full flex flex-col justify-center text-left p-6">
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
  );
}
