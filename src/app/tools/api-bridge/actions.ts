"use server";

import { listCourses, enrollStudent } from '@/lib/services/course-service';
import type { CourseFromAPI, EnrollmentInput } from '@/lib/services/course-service';
import { z } from 'zod';

const enrollSchema = z.object({
  email: z.string().email(),
  courseId: z.string(),
});

export async function getCourses(): Promise<CourseFromAPI[]> {
  try {
    const courses = await listCourses();
    return courses;
  } catch (error) {
    console.error("Error fetching courses:", error);
    // Returning an empty array or you could re-throw a custom error
    return [];
  }
}

export async function enroll(data: EnrollmentInput): Promise<{ success: boolean; message: string }> {
  const validatedData = enrollSchema.safeParse(data);

  if (!validatedData.success) {
    return { success: false, message: "Invalid input data provided for enrollment." };
  }

  try {
    const result = await enrollStudent(validatedData.data);
    return result;
  } catch (error) {
    console.error("Error during enrollment:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to enroll student.";
    return { success: false, message: errorMessage };
  }
}
