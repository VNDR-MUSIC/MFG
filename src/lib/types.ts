

import type { LucideIcon } from "lucide-react";

export type User = {
    id: string;
    username: string;
    email: string;
    membershipId?: string;
    vsdtokens?: number;
    soundklixMembership?: boolean;
    applicationId?: string;
}

export type Question = {
  id: string;
  questionText: string;
  questionType: 'multiple-choice';
  options: string[];
  correctAnswer: string | string[];
};

export type Quiz = {
  id: string;
  title: string;
  questions: Question[];
};

export type Lesson = {
  id: string;
  title: string;
  // For now, content can be a simple string. We can expand this later.
  content: string; 
  videoUrl?: string;
  quiz?: Quiz;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  terminalLearningObjective?: string;
  enablingObjectives?: string[];
  requiredReading?: { title: string; author: string; url: string }[];
  practicalApplication?: { title: string; description: string; };
  keyTerminology?: { term: string; definition: string; }[];
};

export type Course = {
  id: string;
  quarter: number;
  title: string;
  duration: string;
  purpose: string;
  keyLearnings: string[];
  toolsUsed: string[];
  deliverables: string[];
  icon: LucideIcon;
  image: string;
  imageHint: string;
  modules?: Module[]; // Optional detailed curriculum
};

export type Note = {
  id: string;
  userId: string;
  title: string;
  content: string;
  courseId: string | null;
  lastUpdated: string;
};

export type Certificate = {
    id: string;
    studentName: string;
    courseId: string;
    courseName: string;
    completionDate: string;
};

export type Enrollment = {
  id: string;
  userId: string;
  courseId: string;
  enrollmentDate: any; // Can be a Timestamp
  progress: number;
};

    