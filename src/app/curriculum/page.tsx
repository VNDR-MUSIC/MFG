import { courses } from "@/lib/courses";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, Film, ListChecks, Target } from "lucide-react";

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

      <Accordion type="multiple" className="w-full max-w-4xl mx-auto space-y-8">
        {Object.entries(coursesByQuarter).map(([quarter, quarterCourses]) => {
          const quarterInfo = quarterHeadlines[parseInt(quarter) as keyof typeof quarterHeadlines];
          return (
            <AccordionItem value={`quarter-${quarter}`} key={quarter} className="border-none">
                <div className="animated-gradient-border">
                    <Card className="bg-card/80 backdrop-blur-sm">
                        <AccordionTrigger className="p-6 text-left hover:no-underline">
                            <div className="w-full">
                                <h2 className="text-2xl md:text-3xl font-headline font-bold">{quarterInfo.title}</h2>
                                <p className="text-md text-muted-foreground mt-2">{quarterInfo.objective}</p>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                             <Accordion type="multiple" className="w-full space-y-4">
                                {quarterCourses.map(course => (
                                    <AccordionItem value={`course-${course.id}`} key={course.id} className="border-none">
                                        <div className="animated-gradient-border">
                                            <Card className="bg-card/90 backdrop-blur-sm">
                                                <AccordionTrigger className="p-6 text-left hover:no-underline">
                                                    <div className="flex items-start gap-4">
                                                        <course.icon className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                                                        <div>
                                                            <h3 className="text-xl font-headline font-semibold">{course.title}</h3>
                                                            <p className="text-sm text-muted-foreground mt-1">{course.purpose}</p>
                                                        </div>
                                                    </div>
                                                </AccordionTrigger>
                                                <AccordionContent className="px-6 pb-6">
                                                   <div className="space-y-6 pl-12">
                                                        {course.modules && course.modules.length > 0 ? (
                                                             <Accordion type="multiple" className="w-full space-y-2">
                                                                {course.modules.map(module => (
                                                                    <AccordionItem value={`module-${module.id}`} key={module.id} className="border-b border-border/50">
                                                                         <AccordionTrigger className="py-4 text-left hover:no-underline">
                                                                            <div className="flex items-start gap-3">
                                                                                <BookOpen className="w-5 h-5 text-accent mt-1 flex-shrink-0"/>
                                                                                <div>
                                                                                    <h4 className="font-semibold text-lg">{module.title}</h4>
                                                                                    <p className="text-sm text-muted-foreground text-left mt-1">{module.description}</p>
                                                                                </div>
                                                                            </div>
                                                                        </AccordionTrigger>
                                                                        <AccordionContent className="pl-8 pb-4">
                                                                            <ul className="space-y-3">
                                                                                {module.lessons.map(lesson => (
                                                                                    <li key={lesson.id} className="flex items-start gap-3">
                                                                                        {lesson.videoUrl ? <Film className="w-4 h-4 text-muted-foreground mt-1"/> : <CheckCircle className="w-4 h-4 text-muted-foreground mt-1"/>}
                                                                                        <span>
                                                                                            <span className="font-medium text-foreground/90">{lesson.title}</span>
                                                                                            {lesson.quiz && <ListChecks className="inline w-4 h-4 ml-2 text-accent" />}
                                                                                        </span>
                                                                                    </li>
                                                                                ))}
                                                                            </ul>
                                                                        </AccordionContent>
                                                                    </AccordionItem>
                                                                ))}
                                                            </Accordion>
                                                        ) : (
                                                            <div className="text-muted-foreground italic text-center py-4">
                                                                Detailed modules and lessons for this course are coming soon.
                                                            </div>
                                                        )}
                                                   </div>
                                                </AccordionContent>
                                            </Card>
                                        </div>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </AccordionContent>
                    </Card>
                </div>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
