
"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Note } from "@/lib/types";
import { courses } from "@/lib/courses";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Save } from "lucide-react";

const formSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title must be at least 3 characters." })
    .max(100, { message: "Title must be 100 characters or less." }),
  content: z
    .string()
    .min(10, { message: "Content must be at least 10 characters." })
    .max(5000, { message: "Content must be 5000 characters or less." }),
  courseId: z.string().nullable(),
});

interface NoteFormProps {
  note: Note | null;
  onSave: (note: Note) => void;
  onCancel: () => void;
}

export default function NoteForm({ note, onSave, onCancel }: NoteFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: note?.title || "",
      content: note?.content || "",
      courseId: note?.courseId || null,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const updatedNote: Note = {
      id: note?.id || `new-note-${Date.now()}`,
      ...values,
      lastUpdated: new Date().toISOString(),
    };
    onSave(updatedNote);
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <Button variant="ghost" onClick={onCancel} className="mb-4">
                    <ArrowLeft className="mr-2" /> Back to Notes
                </Button>
                <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">
                {note ? "Edit Note" : "Create New Note"}
                </h1>
                <p className="text-lg text-muted-foreground">
                {note ? "Refine your thoughts and strategies." : "Capture your next big idea."}
                </p>
            </div>
        
            <Card className="border-border/60">
                <CardContent className="pt-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Note Title</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g., 'Viral Marketing Ideas'" {...field} />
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
                              <FormLabel>Link to Course (Optional)</FormLabel>
                              <Select onValueChange={(value) => field.onChange(value === 'none' ? null : value)} defaultValue={field.value || 'none'}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a course to link this note to" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="none">General Note (No Course)</SelectItem>
                                  {courses.map(course => (
                                    <SelectItem key={course.id} value={course.id}>
                                      {course.title}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormDescription>
                                Linking a note helps you organize your thoughts by course.
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                            control={form.control}
                            name="content"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Content</FormLabel>
                                <FormControl>
                                <Textarea
                                    placeholder="Jot down your notes, ideas, or reminders here..."
                                    className="min-h-[250px]"
                                    {...field}
                                />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <div className="flex gap-2 justify-end">
                            <Button type="button" variant="outline" onClick={onCancel}>
                                Cancel
                            </Button>
                            <Button type="submit">
                                <Save className="mr-2" />
                                Save Note
                            </Button>
                        </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
