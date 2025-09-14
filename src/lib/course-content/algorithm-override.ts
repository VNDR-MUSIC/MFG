import type { Module } from "@/lib/types";

export const algorithmOverrideModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Deconstructing the Digital Panopticon",
    description: "Understand the psychology behind the algorithms of TikTok, Instagram, and YouTube. Learn what they reward, what they punish, and how to exploit their programming.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "The Feed is a Battlefield: Know Your Enemy",
        content: "A breakdown of the core metrics that drive each platform's algorithm: watch time, engagement velocity, session duration, and more. Learn to think like the machine.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "Content Atomization: The Art of Repurposing",
        content: "Never create just one piece of content. Learn how to take one core idea (a song, a video, a theme) and atomize it into dozens of pieces of micro-content for every platform.",
      },
      {
        id: "lesson-1-3",
        title: "Viral Engineering: Triggering the Cascade",
        content: "Learn about emotional triggers, pattern interrupts, and shareable concepts that are engineered to kickstart the viral cascade. This is about manufacturing luck.",
        quiz: {
          id: "quiz-2-1",
          title: "Algorithm Fundamentals Quiz",
          questions: [
            {
              id: "q1",
              questionText: "What is 'Content Atomization'?",
              questionType: "multiple-choice",
              options: [
                "Deleting old content.",
                "Breaking one large piece of content into many smaller pieces.",
                "Only posting one type of content.",
                "A type of social media advertising."
              ],
              correctAnswer: "Breaking one large piece of content into many smaller pieces.",
            },
          ]
        }
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: The Independent Media Syndicate",
    description: "Stop building on rented land. Learn how to use social media to drive your audience to platforms you own and control.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "The Funnel: From Viral Hit to Superfan",
            content: "A viral video is worthless without a system to capture the audience. Learn how to build a funnel that moves viewers from a TikTok video to your email list or private community.",
        },
        {
            id: "lesson-2-2",
            title: "IMG Social & Newsletter Studio: Your Propaganda Machine",
            content: "A hands-on guide to using the built-in IMG tools to schedule content, analyze what's working, and build a direct line of communication with your core audience that no algorithm can touch.",
        }
    ]
  }
];
