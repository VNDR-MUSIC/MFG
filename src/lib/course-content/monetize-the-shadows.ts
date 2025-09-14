import type { Module } from "@/lib/types";

export const monetizeTheShadowsModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Backdoor to Sync Licensing",
    description: "Bypass the gatekeepers of sync and get your music directly in front of music supervisors and content creators.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Hunting for Placements: Using IVTV Sync Finder",
        content: "Learn how to use intelligence tools to find indie films, games, and web series that are actively looking for music. We'll teach you how to identify the right contacts and what they're looking for.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "The Art of the Cold Outreach",
        content: "Crafting the perfect pitch. This lesson provides you with templates and strategies for reaching out to music supervisors directly, making a memorable impression, and avoiding the spam folder.",
      },
      {
        id: "lesson-1-3",
        title: "One-Stop-Shop: Why It Matters for Indies",
        content: "Learn how to position yourself as a 'one-stop-shop' by controlling both your master and publishing rights. This makes you incredibly easy to license and highly attractive to supervisors on a deadline.",
        quiz: {
          id: "quiz-1-2",
          title: "Sync Licensing Quiz",
          questions: [
            {
              id: "q1",
              questionText: "What does it mean to be a 'one-stop-shop' for licensing?",
              questionType: "multiple-choice",
              options: [
                "You have a website that sells beats.",
                "You control both the master recording and the composition copyrights.",
                "You are signed to a major publisher.",
                "You only make instrumental music."
              ],
              correctAnswer: "You control both the master recording and the composition copyrights.",
            },
          ]
        }
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Weaponizing YouTube and SoundKlix",
    description: "Move beyond standard monetization and turn your content into active revenue streams.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "YouTube Bounty Hunting",
            content: "Learn how to find and monetize user-generated content (UGC) that uses your music without permission. Turn pirates into profit by claiming your content and collecting ad revenue.",
        },
        {
            id: "lesson-2-2",
            title: "SoundKlix: The Artist-First Platform",
            content: "A deep dive into the SoundKlix ecosystem. Understand how its unique monetization model allows you to earn more per stream and license your music directly to a network of creators.",
        }
    ]
  }
];
