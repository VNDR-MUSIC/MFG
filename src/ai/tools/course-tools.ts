'use server';
/**
 * @fileOverview Tools for interacting with the online course hosting platform.
 *
 * - listCoursesTool - A tool to list all available courses.
 * - enrollStudentTool - A tool to enroll a student in a course.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { listCourses, enrollStudent } from '@/lib/services/course-service';

export const listCoursesTool = ai.defineTool(
  {
    name: 'listCourses',
    description: 'List all available courses from the online course hosting platform.',
    inputSchema: z.object({}),
    outputSchema: z.array(z.object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
        status: z.string(),
        price: z.number(),
    })),
  },
  async () => {
    console.log('Listing courses from API...');
    const courses = await listCourses();
    return courses.map(course => ({
        id: course.id,
        title: course.course_title,
        description: course.course_description,
        status: course.status,
        price: course.course_price,
    }));
  }
);


export const enrollStudentTool = ai.defineTool(
    {
        name: 'enrollStudent',
        description: 'Enroll a student into a specified course. Creates a new student account if one does not already exist.',
        inputSchema: z.object({
            courseId: z.string().describe('The ID of the course to enroll the student in.'),
            studentEmail: z.string().email().describe("The student's email address."),
            studentFirstName: z.string().optional().describe("The student's first name."),
            studentLastName: z.string().optional().describe("The student's last name."),
        }),
        outputSchema: z.object({
            success: z.boolean(),
            message: z.string(),
        }),
    },
    async ({ courseId, studentEmail, studentFirstName, studentLastName }) => {
        console.log(`Enrolling student ${studentEmail} in course ${courseId}`);
        return await enrollStudent({
            courseId,
            email: studentEmail,
            firstName: studentFirstName,
            lastName: studentLastName,
        });
    }
);
