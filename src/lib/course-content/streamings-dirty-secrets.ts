import type { Module } from "@/lib/types";

export const streamingsDirtySecretsModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Payout Illusion",
    description: "Uncover how streaming platforms really calculate your royalties and why a million streams might not mean a million-dollar payout.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Decoding the Royalty Pool",
        content: "A detailed breakdown of how Spotify and Apple Music calculate royalties. Understand the pro-rata system and why your per-stream rate is constantly changing.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "Bots, Frauds, and Playlist Scams",
        content: "The dark side of streaming. Learn to identify fraudulent streams, recognize playlisting scams, and protect your artist profile from being flagged or removed.",
      },
    ]
  },
  {
    id: "module-2",
    title: "Module 2: The Superfan Strategy",
    description: "Shift your focus from vanity metrics to building a sustainable career by cultivating a dedicated fanbase.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "Metrics that Matter: LTV over Streams",
            content: "Learn to calculate the Lifetime Value (LTV) of a fan. Understand why 100 true fans who buy merch and tickets are more valuable than 100,000 passive listeners.",
        },
        {
            id: "lesson-2-2",
            title: "Escaping the Playlist Trap",
            content: "Playlists provide temporary spikes, not long-term fans. Learn strategies to drive your own traffic to streaming platforms, encouraging saves, shares, and algorithmic growth.",
        },
        {
            id: "lesson-2-3",
            title: "SoundKlix & ND Radio: Your Unfair Advantage",
            content: "Discover how to leverage the IMG ecosystem. Use SoundKlix for higher, direct payouts and ND Radio for guaranteed exposure to a curated audience of music lovers, not passive listeners.",
            quiz: {
                id: "quiz-2-2",
                title: "Streaming Strategy Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What is LTV in the context of a music career?",
                        questionType: "multiple-choice",
                        options: [
                            "Low Track Volume",
                            "Live Television Viewing",
                            "Lifetime Value (of a fan)",
                            "Long Tail Version"
                        ],
                        correctAnswer: "Lifetime Value (of a fan)",
                    }
                ]
            }
        }
    ]
  }
];
