import type { Module } from "@/lib/types";

export const paperTrailModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Beyond Copyright - The Art of Proof",
    description: "Learn unconventional yet powerful methods for proving ownership of your work, making your claim undeniable without relying solely on government registration.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "The 'Poor Man's Copyright' 2.0: Digital Timestamps",
        content: "Forget mailing CDs to yourself. Learn how to create verifiable, third-party digital timestamps for your project files, lyrics, and demos. We'll cover services and techniques that hold up.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "Building Your Chain of Custody",
        content: "Ownership is about telling a story. This lesson teaches you how to meticulously document your creative process, from voice memos to final masters, creating an unbreakable chain of custody.",
      },
      {
        id: "lesson-1-3",
        title: "Intro to Blockchain for IP: Immutable Records",
        content: "Discover how to register your creative works on a public blockchain. This creates a permanent, tamper-proof record of your ownership that exists outside any single company or government.",
        quiz: {
          id: "quiz-1-1",
          title: "The Art of Proof Quiz",
          questions: [
            {
              id: "q1",
              questionText: "What is the primary goal of creating a 'chain of custody'?",
              questionType: "multiple-choice",
              options: [
                "To make a song go viral.",
                "To document the creative process and prove chronological ownership.",
                "To register a copyright with the government.",
                "To get your music on the radio."
              ],
              correctAnswer: "To document the creative process and prove chronological ownership.",
            },
            {
              id: "q2",
              questionText: "Blockchain registration is a substitute for traditional copyright registration. True or False?",
              questionType: "multiple-choice",
              options: ["True", "False"],
              correctAnswer: "False",
            },
          ]
        }
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: The Silent Vault Strategy",
    description: "Understand the strategic value of keeping some of your work unregistered and private, protecting it from predatory industry practices while still ensuring it's protected.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "When to Register, When to Stay Silent",
            content: "Public registration isn't always the best first move. Learn the strategic advantages of waiting to register a copyright and when it's critical to have that government stamp.",
        },
        {
            id: "lesson-2-2",
            title: "Setting Up Your Digital Vault with VNDR Music",
            content: "A step-by-step guide to using secure, encrypted file-sharing systems as your personal IP vault. Control who has access and create a verifiable log of every interaction with your files.",
        }
    ]
  }
];
