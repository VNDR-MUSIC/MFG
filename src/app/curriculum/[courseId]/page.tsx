

import { courses } from "@/lib/courses";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookOpen,
  Film,
  CheckCircle,
  ListChecks,
  Target,
  Wrench,
  FileText,
  Users,
  Lightbulb,
  GraduationCap,
  ClipboardList,
  Book,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function CourseDetailPage({
  params,
}: {
  params: { courseId: string };
}) {
  const course = courses.find((c) => c.id === params.courseId);

  if (!course) {
    notFound();
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover"
          data-ai-hint={course.imageHint}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 px-4">
          <Badge variant="secondary" className="mb-4 text-sm">
            {course.duration}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
            {course.title}
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            {course.purpose}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-headline font-bold mb-8">
              Course Modules
            </h2>

            {course.modules && course.modules.length > 0 ? (
              <Accordion
                type="multiple"
                className="w-full space-y-4"
                defaultValue={[`module-${course.modules[0].id}`]}
              >
                {course.modules.map((module) => (
                  <AccordionItem
                    value={`module-${module.id}`}
                    key={module.id}
                    className="border-none"
                  >
                    <div className="animated-gradient-border">
                      <AccordionTrigger className="p-6 text-left hover:no-underline bg-card/80 backdrop-blur-sm rounded-t-lg">
                        <div className="flex items-start gap-4">
                          <BookOpen className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="text-xl font-headline font-semibold">
                              {module.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {module.description}
                            </p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="bg-card/80 backdrop-blur-sm rounded-b-lg p-6 space-y-6">
                        
                        {module.terminalLearningObjective && (
                            <div className="p-4 bg-background/50 rounded-lg">
                               <h4 className="font-semibold flex items-center gap-2 mb-2 text-primary"><GraduationCap /> Terminal Learning Objective</h4>
                               <p className="text-sm text-muted-foreground">{module.terminalLearningObjective}</p>
                            </div>
                        )}
                        
                        {module.enablingObjectives && module.enablingObjectives.length > 0 && (
                            <div>
                              <h4 className="font-semibold flex items-center gap-2 mb-3"><ClipboardList /> Enabling Objectives</h4>
                               <ul className="space-y-2">
                                  {module.enablingObjectives.map((objective, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                      <CheckCircle className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                                      <span className="text-sm text-muted-foreground">{objective}</span>
                                    </li>
                                  ))}
                                </ul>
                            </div>
                        )}
                        
                        <Separator />

                        <ul className="space-y-4">
                          {module.lessons.map((lesson) => (
                            <li
                              key={lesson.id}
                              className="flex items-start gap-4 p-4 rounded-md bg-background/50"
                            >
                              {lesson.videoUrl ? (
                                <Film className="w-5 h-5 text-muted-foreground mt-1" />
                              ) : (
                                <CheckCircle className="w-5 h-5 text-muted-foreground mt-1" />
                              )}
                              <div>
                                <span className="font-medium text-foreground/90">
                                  {lesson.title}
                                </span>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {lesson.content}
                                </p>
                                {lesson.quiz && (
                                  <div className="mt-3">
                                    <Button asChild variant="accent" size="sm">
                                      <Link href={`/curriculum/${course.id}/quiz/${lesson.quiz.id}`}>
                                        <ListChecks className="inline w-4 h-4 mr-2" />
                                        Take Quiz
                                      </Link>
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>

                        <Separator />
                        
                        {(module.requiredReading && module.requiredReading.length > 0 || module.keyTerminology && module.keyTerminology.length > 0) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {module.requiredReading && module.requiredReading.length > 0 && (
                                <div>
                                  <h4 className="font-semibold flex items-center gap-2 mb-3"><Book /> Required Reading</h4>
                                  <div className="space-y-3">
                                    {module.requiredReading.map((item, i) => (
                                      <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                                        <p className="font-medium text-foreground">{item.title}</p>
                                        <p>&mdash; {item.author}</p>
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {module.keyTerminology && module.keyTerminology.length > 0 && (
                                <div>
                                  <h4 className="font-semibold flex items-center gap-2 mb-3"><Lightbulb /> Key Terminology</h4>
                                   <div className="space-y-3">
                                    {module.keyTerminology.map((item, i) => (
                                      <div key={i}>
                                        <p className="font-medium text-foreground text-sm">{item.term}</p>
                                        <p className="text-xs text-muted-foreground">{item.definition}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                        )}

                      </AccordionContent>
                    </div>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="text-muted-foreground italic text-center py-12 border-2 border-dashed rounded-lg">
                <p>
                  Detailed modules and lessons for this course are coming soon.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="p-6 bg-card/80 backdrop-blur-sm rounded-lg border">
                <h3 className="font-headline text-xl font-bold mb-2">Ready to Enroll?</h3>
                <p className="text-muted-foreground mb-4">Start your journey to conquer the music industry.</p>
                <Button asChild className="w-full">
                    <Link href="/membership">Join the Uprising</Link>
                </Button>
            </div>

            <div className="animated-gradient-border">
              <div className="p-6 bg-card/80 backdrop-blur-sm rounded-lg">
                <h3 className="font-headline text-xl font-bold mb-4 flex items-center">
                  <Target className="mr-2 text-primary" /> Key Learnings
                </h3>
                <ul className="space-y-2">
                  {course.keyLearnings.map((learning, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {learning}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="animated-gradient-border">
              <div className="p-6 bg-card/80 backdrop-blur-sm rounded-lg">
                <h3 className="font-headline text-xl font-bold mb-4 flex items-center">
                  <Wrench className="mr-2 text-primary" /> Tools Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {course.toolsUsed.map((tool, i) => (
                    <Badge key={i} variant="secondary">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="animated-gradient-border">
              <div className="p-6 bg-card/80 backdrop-blur-sm rounded-lg">
                <h3 className="font-headline text-xl font-bold mb-4 flex items-center">
                  <FileText className="mr-2 text-primary" /> Deliverables
                </h3>
                <ul className="space-y-2">
                  {course.deliverables.map((deliverable, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {deliverable}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
             <div className="p-6 bg-card/80 backdrop-blur-sm rounded-lg border">
                <h3 className="font-headline text-xl font-bold mb-4 flex items-center"><Users className="mr-2 text-primary" />Need 1-on-1 Help?</h3>
                <p className="text-muted-foreground mb-4">Book a private session with an industry veteran to get personalized feedback on your work for this course.</p>
                <Button asChild className="w-full" variant="accent">
                    <Link href="/mentorship">Book a Session</Link>
                </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
