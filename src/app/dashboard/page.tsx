
"use client";

import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { collection, query, where, DocumentData, doc } from 'firebase/firestore';
import Link from "next/link";
import { courses } from "@/lib/courses";
import { useState } from "react";
import type { Enrollment, Note, User } from "@/lib/types";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Music, StickyNote, Award, Loader2, Gem, Target, PlusCircle, Settings, TrendingUp } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import TopOffModal from "@/components/dashboard/TopOffModal";


export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const userName = user?.displayName || user?.email?.split('@')[0] || "Student";
  const [isTopOffModalOpen, setTopOffModalOpen] = useState(false);

  // Memoize the query for the user document
  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  
  const { data: userData, isLoading: loadingUser } = useDoc<User>(userDocRef);

  // Memoize the query for enrollments
  const enrollmentsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'enrollments');
  }, [firestore, user]);

  const { data: enrollments, isLoading: loadingEnrollments } = useCollection<Enrollment>(enrollmentsQuery);

  // You would have a similar hook for achievements/completed courses
  // For now, we'll use a placeholder based on enrollments with 100% progress
  const achievements = enrollments?.filter(e => e.progress === 100) || [];

  const enrolledCourses = enrollments?.map(enrollment => {
    const courseDetails = courses.find(c => c.id === enrollment.courseId);
    return {
      ...courseDetails,
      progress: enrollment.progress,
    };
  }).filter(c => c.id); // Filter out any that didn't match
  
  const totalCourses = courses.length;
  const completedCoursesCount = achievements.length;
  const overallProgress = totalCourses > 0 ? (completedCoursesCount / totalCourses) * 100 : 0;
  
  const vsdTokens = userData?.vsdtokens ?? 0; 


  return (
    <TooltipProvider>
      <div className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
            Welcome, {userName}
          </h1>
          <p className="text-lg text-muted-foreground">
            Your mission begins now. This is your command center.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">VSD Lite Credits</CardTitle>
                  <Tooltip>
                    <TooltipTrigger asChild>
                       <Image src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png" alt="VSD Token" width={24} height={24} className="w-6 h-6" unoptimized />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>VSD Lite credits are used for all university transactions. 1 VSD Lite = 1 USD.</p>
                    </TooltipContent>
                  </Tooltip>
                </CardHeader>
                <CardContent>
                  {loadingUser ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <div className="text-2xl font-bold">{vsdTokens}</div>
                  )}
                  <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => setTopOffModalOpen(true)}>
                          <PlusCircle className="mr-2 h-4 w-4" />
                          Top Off
                        </Button>
                    </TooltipTrigger>
                     <TooltipContent>
                        <p>Purchase more VSD Lite credits.</p>
                    </TooltipContent>
                  </Tooltip>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
                   <Tooltip>
                    <TooltipTrigger asChild>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Total number of courses you have successfully completed.</p>
                    </TooltipContent>
                  </Tooltip>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{completedCoursesCount} / {totalCourses}</div>
                   <p className="text-xs text-muted-foreground">Keep up the momentum</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
                   <Tooltip>
                    <TooltipTrigger asChild>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Your progress towards completing the entire curriculum.</p>
                    </TooltipContent>
                  </Tooltip>
                </CardHeader>
                <CardContent>
                   <div className="text-2xl font-bold">{overallProgress.toFixed(0)}%</div>
                   <Progress value={overallProgress} className="h-2 mt-2"/>
                </CardContent>
              </Card>
            </div>
            
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">My Courses</CardTitle>
                <CardDescription>Your active and completed operations.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {loadingEnrollments ? (
                    <div className="text-center py-12 flex flex-col items-center justify-center">
                        <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                        <p className="text-muted-foreground">Loading your courses...</p>
                    </div>
                ) : enrolledCourses && enrolledCourses.length > 0 ? (
                  enrolledCourses.map((course) => course && (
                    <Link href={`/curriculum/${course.id}`} key={course.id}>
                        <Card className="overflow-hidden transition-all hover:border-primary/50 hover:shadow-lg">
                           <div className="flex items-start p-4">
                                <div className="relative w-24 h-24 mr-4 flex-shrink-0">
                                    <Image src={course.image!} alt={course.title!} fill className="object-cover rounded-md" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-headline font-semibold">{course.title}</h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2">{course.purpose}</p>
                                    <div className="mt-2">
                                        <Progress value={course.progress} className="h-2" />
                                        <p className="text-xs text-muted-foreground mt-1">{course.progress}% complete</p>
                                    </div>
                                </div>
                           </div>
                        </Card>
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
                      <CardDescription>Certificates you've earned.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     {achievements.length > 0 ? (
                        achievements.map(achievement => {
                             const course = courses.find(c => c.id === achievement.courseId);
                             return course && (
                                <div key={achievement.id} className="flex items-center gap-3 p-2 rounded-md bg-card-foreground/5">
                                    <Award className="w-6 h-6 text-accent flex-shrink-0"/>
                                    <p className="text-sm font-medium truncate">{course.title}</p>
                                </div>
                             )
                        })
                     ) : (
                         <p className="text-center text-sm text-muted-foreground py-8">Your achievements will be displayed here.</p>
                     )}
                      <Button variant="outline" className="w-full" asChild>
                          <Link href="/dashboard/achievements">View All Achievements</Link>
                      </Button>
                  </CardContent>
              </Card>
              
               <Card className="border-border/60">
                  <CardHeader>
                      <CardTitle className="font-headline text-2xl">Quick Tools</CardTitle>
                      <CardDescription>Your most-used utilities.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                     <Tooltip>
                        <TooltipTrigger asChild><Button variant="ghost" className="w-full justify-start" asChild><Link href="/dashboard/notes"><StickyNote className="mr-2"/> My Notes</Link></Button></TooltipTrigger>
                        <TooltipContent side="left"><p>Create and manage your personal notes.</p></TooltipContent>
                     </Tooltip>
                     <Tooltip>
                        <TooltipTrigger asChild><Button variant="ghost" className="w-full justify-start" asChild><Link href="/tools/contract-analyzer"><BookOpen className="mr-2"/> Contract Analyzer</Link></Button></TooltipTrigger>
                        <TooltipContent side="left"><p>Analyze music contracts with AI.</p></TooltipContent>
                     </Tooltip>
                     <Tooltip>
                        <TooltipTrigger asChild><Button variant="ghost" className="w-full justify-start" asChild><Link href="/tools/social-media-analyzer"><TrendingUp className="mr-2"/> Social Analyzer</Link></Button></TooltipTrigger>
                        <TooltipContent side="left"><p>Analyze your social media posts with AI.</p></TooltipContent>
                     </Tooltip>
                     <Tooltip>
                        <TooltipTrigger asChild><Button variant="ghost" className="w-full justify-start" asChild><Link href="/dashboard/settings"><Settings className="mr-2"/> Profile Settings</Link></Button></TooltipTrigger>
                        <TooltipContent side="left"><p>Manage your account and profile settings.</p></TooltipContent>
                     </Tooltip>
                  </CardContent>
              </Card>
          </div>
        </div>
        <TopOffModal isOpen={isTopOffModalOpen} onClose={() => setTopOffModalOpen(false)} />
      </div>
    </TooltipProvider>
  );
}

    
    
