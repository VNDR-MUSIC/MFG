
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { courses } from "@/lib/courses";
import { Award, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, DocumentData } from "firebase/firestore";
import type { Enrollment, Course } from "@/lib/types";

export default function AchievementsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  // Memoize the query for enrollments
  const enrollmentsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'enrollments');
  }, [firestore, user]);

  const { data: enrollments, isLoading: loadingEnrollments } = useCollection<Enrollment>(enrollmentsQuery);
  
  // Filter for completed courses and map to course details
  const completedCourses = (enrollments || [])
    .filter(e => e.progress === 100)
    .map(enrollment => {
      const courseDetails = courses.find(c => c.id === enrollment.courseId);
      return courseDetails ? { ...courseDetails, completionDate: (enrollment.enrollmentDate?.toDate() || new Date()) } : null;
    })
    .filter((c): c is Course & { completionDate: Date } => c !== null);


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
                <CardDescription>
                  {loadingEnrollments 
                    ? "Loading your achievements..." 
                    : `You have completed ${completedCourses.length} course${completedCourses.length === 1 ? "" : "s"}.`
                  }
                </CardDescription>
            </CardHeader>
            <CardContent>
                {loadingEnrollments ? (
                    <div className="text-center py-12 flex flex-col items-center justify-center">
                        <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                        <p className="text-muted-foreground">Loading your achievements...</p>
                    </div>
                ) : completedCourses.length > 0 ? (
                    <div className="space-y-4">
                        {completedCourses.map(course => (
                            <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg bg-card-foreground/5">
                                <div className="flex items-center gap-4">
                                    <Award className="w-8 h-8 text-accent"/>
                                    <div>
                                        <h3 className="font-semibold text-lg">{course.title}</h3>
                                        <p className="text-sm text-muted-foreground">Completed on: {course.completionDate.toLocaleDateString()}</p>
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
                         <Button asChild className="mt-6">
                          <Link href="/curriculum">Explore Curriculum</Link>
                      </Button>
                    </div>
                )}
            </CardContent>
        </Card>

    </div>
  );
}
