import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { courses } from "@/lib/courses";
import { ArrowRight, Award, BookOpen, Target } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Mock data for student progress
const enrolledCourses = [
  { ...courses[0], progress: 75, completed: false },
  { ...courses[1], progress: 100, completed: true },
  { ...courses[2], progress: 30, completed: false },
  { ...courses[4], progress: 100, completed: true },
];

const achievements = [
    { icon: Award, title: "Publisher's Gambit", description: "Completed 'Operation: The Publisher's Gambit'", color: "text-amber-400" },
    { icon: Target, title: "Streaming Secrets", description: "Completed 'Operation: Streaming's Dirty Secrets'", color: "text-sky-400" },
    { icon: BookOpen, title: "First Quarter", description: "Completed all Q1 courses", color: "text-emerald-400" },
];

export default function DashboardPage() {
  return (
    <TooltipProvider>
      <div className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
            Welcome Back, Student
          </h1>
          <p className="text-lg text-muted-foreground">
            Your mission continues. Here is your current progress.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">My Courses</CardTitle>
                <CardDescription>Your active and completed courses.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {enrolledCourses.map((course) => (
                  <Link href="#" key={course.id}>
                    <div className="group flex flex-col sm:flex-row items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                      <Image 
                        src={course.image}
                        alt={course.title}
                        width={150}
                        height={100}
                        className="rounded-md object-cover w-full sm:w-[150px] h-[100px]"
                      />
                      <div className="flex-1 w-full">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold group-hover:text-primary transition-colors">{course.title}</p>
                            <p className="text-sm text-muted-foreground">{course.duration}</p>
                          </div>
                          {course.completed && <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">Completed</Badge>}
                        </div>
                        <div className="flex items-center gap-3">
                          <Progress value={course.progress} className="h-2 flex-1"/>
                          <span className="text-sm text-muted-foreground">{course.progress}%</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
              <Card className="border-border/60">
                  <CardHeader>
                      <CardTitle className="font-headline text-2xl">Achievements</CardTitle>
                      <CardDescription>Badges you've earned.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      {achievements.map((ach, index) => (
                          <div key={index} className="flex items-center gap-4">
                              <Tooltip>
                                  <TooltipTrigger asChild>
                                      <div className="p-3 bg-muted rounded-lg cursor-pointer">
                                          <ach.icon className={`w-6 h-6 ${ach.color}`} />
                                      </div>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                      <p>{ach.description}</p>
                                  </TooltipContent>
                              </Tooltip>
                              <div>
                                  <p className="font-semibold">{ach.title}</p>
                                  <p className="text-sm text-muted-foreground">{ach.description}</p>
                              </div>
                          </div>
                      ))}
                  </CardContent>
              </Card>

              <Card className="border-border/60 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardHeader>
                      <CardTitle className="font-headline text-2xl">Explore New Courses</CardTitle>
                      <CardDescription>Expand your arsenal with new knowledge.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button asChild>
                            <Link href="/">
                                View Full Curriculum <ArrowRight className="ml-2" />
                            </Link>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>See all available courses in the curriculum.</p>
                      </TooltipContent>
                    </Tooltip>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
