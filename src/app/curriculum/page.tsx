
import { courses } from "@/lib/courses";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

export default function CurriculumPage() {
    const coursesByQuarter = courses.reduce((acc, course) => {
        (acc[course.quarter] = acc[course.quarter] || []).push(course);
        return acc;
      }, {} as Record<number, typeof courses>);

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <Badge variant="accent" className="mb-4">THE FULL BLUEPRINT</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Complete Curriculum
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          An interactive overview of the entire year-long operation. Explore every course, module, and lesson designed to arm you for the industry.
        </p>
      </section>

      <div className="space-y-20">
        {Object.entries(coursesByQuarter).map(([quarter, quarterCourses]) => {
          const quarterInfo = quarterHeadlines[parseInt(quarter) as keyof typeof quarterHeadlines];
          
          const getGridClasses = (index: number, total: number) => {
             // Default is single column span
            let colSpan = 'lg:col-span-1';
            let rowSpan = 'lg:row-span-1';

            if (total === 5) { // Layout for Quarter 1
                if (index === 0) colSpan = 'lg:col-span-2';
                if (index === 1) colSpan = 'lg:col-span-1';
                if (index === 2) colSpan = 'lg:col-span-1';
                if (index === 3) colSpan = 'lg-col-span-1';
                if (index === 4) colSpan = 'lg-col-span-2';
            } else if (total === 4) { // Layout for Quarter 3 & 4
                if (index === 0) colSpan = 'lg:col-span-2';
            } else if (total === 3) { // Layout for Quarter 2
                if (index === 0) colSpan = 'lg:col-span-2';
            }
            
            return `${colSpan} ${rowSpan}`;
          }

          return (
            <section key={quarter} id={`quarter-${quarter}`}>
                <div className="mb-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2">{quarterInfo.title}</h2>
                    <p className="text-md md:text-lg text-muted-foreground max-w-2xl mx-auto">{quarterInfo.objective}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-4">
                    {quarterCourses.map((course, courseIndex) => {
                        return (
                            <div key={course.id} className={cn("row-span-1", getGridClasses(courseIndex, quarterCourses.length))}>
                                <Card className="h-full w-full overflow-hidden group relative">
                                     <Image
                                        src={course.image}
                                        alt={course.title}
                                        fill
                                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                        data-ai-hint={course.imageHint}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                    
                                    <div className="relative h-full flex flex-col justify-end p-6 text-white">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="bg-primary/20 border border-primary/50 rounded-lg p-2">
                                                <course.icon className="w-6 h-6 text-primary" />
                                            </div>
                                            <Badge variant="secondary" className="mb-1">{course.duration}</Badge>
                                        </div>
                                        <h3 className="text-2xl font-headline font-bold text-primary-foreground">{course.title}</h3>
                                        <p className="text-sm text-muted-foreground mb-4 mt-1 max-w-prose">{course.purpose}</p>

                                        <Button asChild className="mt-auto self-start group-hover:bg-accent transition-colors">
                                            <Link href={`/curriculum/${course.id}`}>
                                                View Course <ArrowRight className="ml-2 transform -rotate-45 group-hover:rotate-0 transition-transform" />
                                            </Link>
                                        </Button>
                                    </div>
                                </Card>
                            </div>
                        )
                    })}
                </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
