import type { Module } from "@/lib/types";

export const theScamBibleModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Recognizing the Grift",
    description: "Develop a sixth sense for the most common scams that target aspiring artists, saving you thousands of dollars and years of wasted time.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "The Playlist Lie: Pay-for-Placement Schemes",
        content: "A deep dive into the world of fraudulent playlists. Learn how to spot bot-driven streams, identify scam playlisters, and understand why these services do more harm than good.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "Fake Gurus and PR Mills",
        content: "From 'guaranteed press' to 'major label connections,' we'll expose the language and tactics used by fake PR companies and music marketing 'gurus' who prey on artists' dreams.",
      },
      {
        id: "lesson-1-3",
        title: "Illegitimate Awards and 'Opportunities'",
        content: "Learn the difference between a legitimate showcase and a pay-to-play 'battle of the bands.' We'll give you a checklist to vet any opportunity that asks for your money upfront.",
        quiz: {
          id: "quiz-3-2",
          title: "Scam Recognition Quiz",
          questions: [
            {
              id: "q1",
              questionText: "A music promoter guarantees you 100,000 streams for $500. What is the most likely outcome?",
              questionType: "multiple-choice",
              options: [
                "You will become a famous artist overnight.",
                "The streams will be from bots, potentially getting your song removed from platforms.",
                "You will get a record deal.",
                "You will get real, engaged fans."
              ],
              correctAnswer: "The streams will be from bots, potentially getting your song removed from platforms.",
            },
          ]
        }
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: The Artist's Shield",
    description: "Equip yourself with the tools and knowledge to vet any service or individual, protecting your career and finances.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "Due Diligence 101",
            content: "A practical guide to researching any company or individual before you work with them. We'll show you where to look for reviews, red flags, and signs of legitimacy.",
        },
        {
            id: "lesson-2-2",
            title: "Using the Verified Services Directory",
            content: "An overview of the IMG's internal directory of trusted, vetted partners. Learn how to leverage our network to find legitimate promotion, legal advice, and other services.",
        }
    ]
  }
];
