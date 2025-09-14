import type { Module } from "@/lib/types";

export const theRevenueHydraModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Productizing Your Knowledge",
    description: "Stop trading time for money. Learn how to package your unique skills and knowledge into scalable digital products.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "What Do You Know? Identifying Your 'Secret Sauce'",
        content: "Every artist has a unique skill. Are you a master of melody? A social media genius? A wiz at home recording? This lesson helps you identify the knowledge you can sell.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "The Digital Product Toolbox: Ebooks, Courses, and More",
        content: "A breakdown of different digital product formats. Learn the pros and cons of writing an ebook, creating a video course, or offering a paid newsletter.",
      },
      {
        id: "lesson-1-3",
        title: "VNDR Seminar Builder: From Idea to Income",
        content: "A practical guide to using the VNDR platform to create and sell your first digital product. We'll cover everything from outlining your content to setting up a payment gateway.",
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Building Your Business Ecosystem",
    description: "Learn how to create a interconnected web of offerings that increases the lifetime value of every fan.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "The Value Ladder: From Free to Premium",
            content: "Map out a customer journey that moves people from free content (social media), to low-cost products (your music), to mid-tier offerings (merch), to high-ticket services (1-on-1 coaching).",
        },
        {
            id: "lesson-2-2",
            title: "The IMG Membership Hub: Your Own Patreon",
            content: "Learn how to use the IMG tools to create your own subscription service, offering exclusive content and community access for a recurring monthly fee.",
        },
        {
            id: "lesson-2-3",
            title: "Bundling and Upsells: Maximizing Every Transaction",
            content: "Discover the art of bundling your products and services. Learn how to offer strategic upsells to customers at the point of sale, dramatically increasing your average order value.",
            quiz: {
                id: "quiz-4-2",
                title: "Revenue Streams Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What is the purpose of a 'Value Ladder'?",
                        questionType: "multiple-choice",
                        options: [
                            "To rank your songs from best to worst.",
                            "To create a customer journey from free content to high-ticket offers.",
                            "To measure your social media engagement.",
                            "A type of audio engineering equipment."
                        ],
                        correctAnswer: "To create a customer journey from free content to high-ticket offers.",
                    }
                ]
            }
        }
    ]
  }
];
