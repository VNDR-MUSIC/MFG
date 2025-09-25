
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Music } from "lucide-react";
import Link from "next/link";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useAuth } from "@/contexts/auth-context";

export default function DashboardPage() {
  const { user } = useAuth();
  const enrolledCourses: any[] = [];
  const achievements: any[] = [];
  
  const userName = user?.displayName || user?.email?.split('@')[0] || "Student";

  return (
    <TooltipProvider>
      <div className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
            Welcome, {userName}
          </h1>
          <p className="text-lg text-muted-foreground">
            Your mission begins now. Enroll in a course to start your journey.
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
                {enrolledCourses.length > 0 ? (
                  enrolledCourses.map((course) => (
                    <Link href="#" key={course.id}>
                      {/* Course item would go here */}
                    </Link>
                  ))
                ) : (
                  <div className="text-center py-12 border-2 border-dashed rounded-lg">
                      <Music className="mx-auto h-12 w-12 text-muted-foreground" />
                      <h3 className="mt-4 text-lg font-semibold">No Courses Yet</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                          You haven't enrolled in any courses.
                      </p>
                      <Button asChild className="mt-6">
                          <Link href="/curriculum">Explore Curriculum</Link>
                      </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
              <Card className="border-border/60">
                  <CardHeader>
                      <CardTitle className="font-headline text-2xl">Achievements</CardTitle>
                      <CardDescription>Badges you&apos;ve earned.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-center text-muted-foreground py-12">
                     <p>Your achievements will be displayed here as you earn them.</p>
                  </CardContent>
              </Card>

              <Card className="border-border/60 bg-gradient-to-br from-primary/10 to-transparent">
                  <CardHeader>
                      <CardTitle className="font-headline text-2xl">Ready to Begin?</CardTitle>
                      <CardDescription>Join the university and unlock your potential.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button asChild size="lg">
                            <Link href="/membership">
                                Apply Now <ArrowRight className="ml-2" />
                            </Link>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>View membership options and apply today.</p>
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
