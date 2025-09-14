"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCourses, enroll } from './actions';
import type { CourseFromAPI } from '@/lib/services/course-service';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Badge } from '@/components/ui/badge';
import { Loader2, AlertTriangle, List, UserPlus } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  courseId: z.string().min(1, { message: "Please select a course." }),
});

export default function ApiBridgePage() {
  const { toast } = useToast();
  const [courses, setCourses] = useState<CourseFromAPI[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingEnroll, setLoadingEnroll] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      courseId: "",
    },
  });

  const handleListCourses = async () => {
    setLoadingCourses(true);
    setError(null);
    try {
      const fetchedCourses = await getCourses();
      setCourses(fetchedCourses);
      if (fetchedCourses.length === 0){
        toast({
            title: "No Courses Found",
            description: "No courses were returned from the API.",
            variant: "default",
        });
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
       toast({
        title: "Error Fetching Courses",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoadingCourses(false);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoadingEnroll(true);
    const result = await enroll(values);
    setLoadingEnroll(false);
    
    if (result.success) {
      toast({
        title: "Enrollment Successful",
        description: result.message,
      });
      form.reset();
    } else {
      toast({
        title: "Enrollment Failed",
        description: result.message,
        variant: "destructive",
      });
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          API Bridge
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Interact directly with the online course hosting platform API.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* List Courses Section */}
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2"><List /> List Courses</CardTitle>
            <CardDescription>
              Fetch all available courses from the external course platform.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleListCourses} disabled={loadingCourses} className="w-full">
              {loadingCourses && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loadingCourses ? "Fetching Courses..." : "List All Courses"}
            </Button>
            {error && (
              <div className="text-destructive text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" /> {error}
              </div>
            )}
            {courses.length > 0 && (
              <div className="max-h-96 overflow-y-auto border rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {courses.map(course => (
                        <TableRow key={course.id}>
                            <TableCell className="font-medium">{course.course_title}</TableCell>
                            <TableCell>${course.course_price}</TableCell>
                            <TableCell><Badge variant={course.status === 'published' ? 'default' : 'secondary'}>{course.status}</Badge></TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enroll Student Section */}
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2"><UserPlus /> Enroll Student</CardTitle>
            <CardDescription>
              Enroll a new or existing student into a course.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student Email</FormLabel>
                      <FormControl>
                        <Input placeholder="student@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="courseId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Course to Enroll In</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a course" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {courses.length > 0 ? courses.map(course => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.course_title}
                            </SelectItem>
                          )) : <SelectItem value="none" disabled>Fetch courses first</SelectItem>}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loadingEnroll || courses.length === 0} className="w-full">
                  {loadingEnroll && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {loadingEnroll ? "Enrolling..." : "Enroll Student"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
