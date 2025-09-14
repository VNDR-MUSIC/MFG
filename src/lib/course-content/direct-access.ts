import type { Module } from "@/lib/types";

export const directAccessModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Building Your Own Digital Venue",
    description: "Learn the fundamentals of creating your own online headquarters for your music, merch, and content, completely independent of third-party platforms.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Why D2C is Non-Negotiable",
        content: "An essential lesson on the importance of owning your audience and data. We'll break down the fees you're losing to distributors and platforms and show you the path to true ownership.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "The IndieStore Framework: Your Bandcamp Killer",
        content: "A step-by-step guide to setting up your own store using the IMG architecture. Sell digital downloads, physical merch, tickets, and experiences with zero commission.",
      },
    ]
  },
  {
    id: "module-2",
    title: "Module 2: The Art of the Drop",
    description: "Master the strategies of hype, scarcity, and exclusivity to create massive demand and sell out your products.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "Scarcity and Exclusivity: Driving Demand",
            content: "Learn the psychology behind limited edition drops, exclusive content for superfans, and windowed releases. Create 'I have to have it' moments for your audience.",
        },
        {
            id: "lesson-2-2",
            title: "The Sales Funnel for Musicians",
            content: "It's not just about a 'buy' button. Learn how to create simple but effective sales funnels with upsells, cross-sells, and bundles to maximize the value of every single transaction.",
        },
        {
            id: "lesson-2-3",
            title: "VNDR Sales Toolkit: Your Control Panel",
            content: "A practical walkthrough of the VNDR toolkit to manage your inventory, process payments directly, and analyze your sales data to see what's working.",
            quiz: {
                id: "quiz-2-3",
                title: "D2C Strategy Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What is the primary advantage of a D2C (Direct to Consumer) model?",
                        questionType: "multiple-choice",
                        options: [
                            "Getting on more Spotify playlists.",
                            "Owning your customer data and relationship.",
                            "Paying more fees to distributors.",
                            "It's the only way to release music."
                        ],
                        correctAnswer: "Owning your customer data and relationship.",
                    }
                ]
            }
        }
    ]
  }
];
