import type { Module } from "@/lib/types";

export const theGhostKeyModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Intelligence Gathering",
    description: "Learn how to find the secret handshakes, hidden events, and key players that operate behind the public facade of the music industry.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Digital Eavesdropping: Using Social Listening",
        content: "Monitor the conversations of A&Rs, managers, and music supervisors. Learn to use tools to track industry chatter and identify opportunities before they're announced.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "Music Industry Today: Your Intelligence Briefing",
        content: "A guide to using industry intelligence platforms to find out who just got funded, what new labels are starting, and which companies are looking for talent.",
      },
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Infiltration & Social Proof",
    description: "Gain access to exclusive circles by building social proof and leveraging the IMG network.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "Manufacturing Social Proof",
            content: "It's not about faking it. It's about strategically showcasing your wins. Learn how to leverage your ND Radio interview, podcast features, and SoundKlix stats to build credibility.",
        },
        {
            id: "lesson-2-2",
            title: "VNDR Cipher Codes: The Digital Backstage Pass",
            content: "Understand and utilize the referral and invite system within the IMG network to gain access to private showcases, listening parties, and networking events.",
        },
        {
            id: "lesson-2-3",
            title: "The Art of the 'Smart' DM",
            content: "Learn how to approach industry professionals online without being annoying or desperate. Craft messages that provide value and start genuine conversations.",
            quiz: {
                id: "quiz-3-1",
                title: "Networking Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What is the goal of 'Manufacturing Social Proof'?",
                        questionType: "multiple-choice",
                        options: [
                            "To lie about your accomplishments.",
                            "To strategically showcase your genuine achievements to build credibility.",
                            "To buy fake followers and streams.",
                            "To get a verified checkmark on Instagram."
                        ],
                        correctAnswer: "To strategically showcase your genuine achievements to build credibility.",
                    }
                ]
            }
        }
    ]
  }
];
