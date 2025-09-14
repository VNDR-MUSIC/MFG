/**
 * @fileOverview Service for interacting with the online course hosting platform API.
 */

const API_BASE_URL = 'https://api.onlinecoursehost.com/api';

async function getHeaders() {
  const token = process.env.ONLINE_COURSE_HOST_TOKEN;
  if (!token || token === '<your_integration_token>') {
    throw new Error('ONLINE_COURSE_HOST_TOKEN is not set in the environment variables.');
  }
  return {
    'X-INTEGRATION-TOKEN': token,
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
}

export type CourseFromAPI = {
  id: string;
  course_title: string;
  course_subtitle: string;
  course_slug: string;
  course_description: string;
  status: string; // 'published', 'unpublished', 'draft'
  course_price: number;
  course_currency: string;
  thumbnail_url: string;
};

/**
 * Lists all courses from the online course hosting platform.
 * @returns A promise that resolves to an array of courses.
 */
export async function listCourses(): Promise<CourseFromAPI[]> {
  const headers = await getHeaders();
  const response = await fetch(`${API_BASE_URL}/pabbly-tenant-courses`, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Failed to list courses:', errorText);
    throw new Error(`Failed to list courses: ${response.statusText}`);
  }

  const data = await response.json();
  return data.courses as CourseFromAPI[];
}

export type EnrollmentInput = {
  email: string;
  courseId: string;
  firstName?: string;
  lastName?: string;
};

/**
 * Enrolls a student into a course. Creates a student account if it doesn't exist.
 * @param input - The enrollment details.
 * @returns A promise that resolves when the student is enrolled.
 */
export async function enrollStudent(input: EnrollmentInput): Promise<{ success: boolean; message: string }> {
  const headers = await getHeaders();
  const body = {
    email: input.email,
    course_id: input.courseId,
    first_name: input.firstName,
    last_name: input.lastName,
  };

  const response = await fetch(`${API_BASE_URL}/zapier-enroll-student-action-webhook`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
     const errorText = await response.text();
    console.error('Failed to enroll student:', errorText);
    throw new Error(`Failed to enroll student: ${response.statusText}`);
  }
  
  const responseData = await response.json();

  return {
    success: true,
    message: responseData.message || 'Student enrolled successfully.',
  };
}
