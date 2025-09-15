import { courses } from "@/lib/courses";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, BrainCircuit, KeyRound, Network, ShieldCheck, SquarePen } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const features = [
  {
    icon: BrainCircuit,
    title: "Forbidden Knowledge",
    description: "Access a curriculum built on the industry's unwritten rules and hidden mechanics. We teach you the things the major labels don't want you to know.",
  },
  {
    icon: ShieldCheck,
    title: "AI-Powered Arsenal",
    description: "Utilize a suite of AI tools designed to analyze contracts, predict social media impact, and give you a strategic edge in a data-driven world.",
  },
  {
    icon: KeyRound,
    title: "The Underground Network",
    description: "Tap into our private network of indie artists, trusted promoters, and verified service providers. Your connections are your most valuable asset.",
  },
];

const featuredCourses = courses.filter(c => ["the-publishers-gambit", "algorithm-override", "direct-access", "the-negotiators-art"].includes(c.id));
const heroImage = PlaceHolderImages.find(img => img.id === 'hero-artist-stage');

export default function LandingBPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 text-center text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-background to-primary/80 z-0"></div>
        {heroImage && <Image
          src={heroImage.imageUrl}
          alt="Artist performing on stage"
          fill
          className="object-cover object-center z-[-1] opacity-20"
          data-ai-hint={heroImage.imageHint}
        />}
        <div className="container relative z-10">
          <Badge variant="accent" className="mb-4 text-sm">Stop Playing Their Game. Change It.</Badge>
          <h1 className="text-4xl md:text-7xl font-headline font-bold tracking-tight mb-4 text-shadow-lg">
            Don't Just Play the Game. Rewrite the Rules.
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
            A year-long covert operation to master the music business, weaponize your independence, and build an empire that answers to no one.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/membership">Begin Your Initiation <ArrowRight /></Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link href="/curriculum">Survey the Intel</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Your Unfair Advantage</h2>
            <p className="text-md text-muted-foreground mt-2 max-w-2xl mx-auto">This isn't just an education. It's an arsenal.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="animated-gradient-border">
                <Card className="bg-card/80 backdrop-blur-sm h-full text-center">
                  <CardHeader>
                    <div className="mx-auto bg-primary/20 border border-primary/50 rounded-lg p-3 w-fit mb-4">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Courses */}
      <section id="featured-courses" className="py-20 bg-muted/20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Featured Operations</h2>
            <p className="text-md text-muted-foreground mt-2 max-w-2xl mx-auto">A glimpse into the curriculum designed to dismantle the industry machine.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {featuredCourses.map((course) => (
                <div key={course.id} className="animated-gradient-border group">
                  <Card className="bg-card/80 backdrop-blur-sm h-full flex flex-col md:flex-row items-center overflow-hidden">
                    <Image
                        src={course.image}
                        alt={course.title}
                        width={200}
                        height={200}
                        className="w-full h-48 md:w-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={course.imageHint}
                      />
                    <CardContent className="p-6 flex-grow flex flex-col">
                      <Badge variant="secondary" className="mb-2 w-fit">{`Quarter ${course.quarter}`}</Badge>
                      <h3 className="text-xl font-headline font-semibold mb-2">{course.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 flex-grow">{course.purpose}</p>
                      <Button variant="outline" size="sm" asChild className="mt-auto self-start">
                          <Link href={`/curriculum`}>Learn More <ArrowRight className="ml-2" /></Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ))}
          </div>
           <div className="text-center mt-12">
                <Button size="lg" variant="ghost" asChild>
                    <Link href="/curriculum">View Full Curriculum <ArrowRight /></Link>
                </Button>
            </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background">
          <div className="container mx-auto">
              <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold">Your Path to Power</h2>
                  <p className="text-md text-muted-foreground mt-2">A simple, three-step mission.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative">
                  {/* Dashed Lines */}
                  <div className="hidden md:block absolute top-1/2 left-0 w-full h-px">
                      <svg width="100%" height="2" className="absolute top-1/2 -translate-y-1/2">
                          <line x1="0" y1="1" x2="100%" y2="1" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="8 8" />
                      </svg>
                  </div>
                  
                  <div className="flex flex-col items-center relative bg-background px-4">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold font-headline text-2xl border-4 border-background mb-4">1</div>
                      <h3 className="text-xl font-headline font-semibold mb-2">Enroll & Initiate</h3>
                      <p className="text-muted-foreground">Join the university and gain immediate access to the entire curriculum, AI toolkit, and private network.</p>
                  </div>
                  <div className="flex flex-col items-center relative bg-background px-4">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold font-headline text-2xl border-4 border-background mb-4">2</div>
                      <h3 className="text-xl font-headline font-semibold mb-2">Master the Operations</h3>
                      <p className="text-muted-foreground">Progress through the year-long curriculum at your own pace. Complete missions, earn achievements, and build your arsenal.</p>
                  </div>
                   <div className="flex flex-col items-center relative bg-background px-4">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold font-headline text-2xl border-4 border-background mb-4">3</div>
                      <h3 className="text-xl font-headline font-semibold mb-2">Conquer the Industry</h3>
                      <p className="text-muted-foreground">Apply your knowledge, leverage the network, and build a sustainable, independent career on your own terms.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">The Industry Is Changing. Lead The Charge.</h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">Stop waiting for permission. The tools, the network, and the knowledge are all here. The only thing missing is you.</p>
            <Button size="lg" variant="accent" asChild>
                <Link href="/membership">Enroll and Seize Control</Link>
            </Button>
        </div>
      </section>

    </div>
  );
}
