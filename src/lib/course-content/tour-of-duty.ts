
import type { Module } from "@/lib/types";

export const tourOfDutyModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Lean Touring Machine",
    description: "Forget money-pit tours. Learn to plan and execute profitable tours by minimizing expenses and maximizing revenue at every stop.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "The Tour is a Business, Not a Party",
        content: "A complete mindset shift. This lesson teaches you how to create a detailed P&L (Profit & Loss) statement for your tour before you even book a single venue.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "IMG Tour Budget Planner: Your Financial Bible",
        content: "A hands-on walkthrough of the IMG tour budgeting tool. Learn to track every dollar, from gas and lodging to merch sales and performance fees, in real-time.",
      },
      {
        id: "lesson-1-3",
        title: "Alternative Revenue: House Concerts & Corporate Gigs",
        content: "Expand your definition of a 'venue.' Learn the lucrative art of booking high-paying house concerts, private parties, and corporate events to fund your entire tour.",
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Guerrilla Booking & Promotion",
    description: "Secure your own gigs, build valuable local connections, and pack rooms without a professional booking agent.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "The Local Plug Database: Your Golden Ticket",
            content: "Learn how to tap into the IMG network to find and connect with local promoters, venue owners, and opening acts in any city.",
        },
        {
            id: "lesson-2-2",
            title: "Community Sponsorships: Getting Paid to Show Up",
            content: "A masterclass in securing sponsorships from local businesses (coffee shops, clothing stores, breweries) to cover your costs and increase your local footprint.",
        },
        {
            id: "lesson-2-3",
            title: "The Street Team 2.0",
            content: "Learn how to build and mobilize a digital street team in each city before you arrive, ensuring you're playing to an engaged crowd, not an empty room.",
            quiz: {
                id: "quiz-4-1",
                title: "Touring Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What is the first step in planning a lean tour?",
                        questionType: "multiple-choice",
                        options: [
                            "Buying a van.",
                            "Designing merch.",
                            "Creating a detailed Profit & Loss statement.",
                            "Booking the biggest venue possible."
                        ],
                        correctAnswer: "Creating a detailed Profit & Loss statement.",
                    }
                ]
            }
        }
    ]
  }
];
