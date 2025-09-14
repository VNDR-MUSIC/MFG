import type { LucideIcon } from "lucide-react";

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
};

export type Note = {
  id: string;
  title: string;
  content: string;
  courseId: string | null;
  lastUpdated: string;
};
