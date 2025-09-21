"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { courses } from "@/lib/courses";
import { Award, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

// In a real app, this would come from a user's progress data.
const completedCoursesData = [
    courses.find(c => c.id === "the-publishers-gambit"),
];

export default function AchievementsPage() {
  const [completedCourses, setCompletedCourses] = useState<({
    completionDate: Date | null;
  } & typeof completedCoursesData[0])[]>([]);

  useEffect(() => {
    // Set completion date on the client to avoid hydration mismatch
    setCompletedCourses(
      completedCoursesData.map(course => ({
        ...course,
        completionDate: new Date(),
      }))
    );
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
            My Achievements
          </h1>
          <p className="text-lg text-muted-foreground">
            Official recognition for your hard-earned expertise.
          </p>
        </section>

        <Card>
            <CardHeader>
                <CardTitle>Completed Courses</CardTitle>
                <CardDescription>You have completed {completedCourses.length} course{completedCourses.length === 1 ? "" : "s"}.</CardDescription>
            </CardHeader>
            <CardContent>
                {completedCourses.length > 0 ? (
                    <div className="space-y-4">
                        {completedCourses.map(course => course && (
                            <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg bg-card-foreground/5">
                                <div className="flex items-center gap-4">
                                    <Award className="w-8 h-8 text-accent"/>
                                    <div>
                                        <h3 className="font-semibold text-lg">{course.title}</h3>
                                        {course.completionDate ? (
                                             <p className="text-sm text-muted-foreground">Completed on: {course.completionDate.toLocaleDateString()}</p>
                                        ) : (
                                            <p className="text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Calculating date...</p>
                                        )}
                                    </div>
                                </div>
                                <Button asChild>
                                    <Link href={`/dashboard/achievements/${course.id}`}>
                                        View Certificate <ArrowRight className="ml-2"/>
                                    </Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 border-2 border-dashed rounded-lg">
                        <Award className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-semibold">No Achievements Yet</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Complete a course to earn your first certificate.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>

    </div>
  );
}
