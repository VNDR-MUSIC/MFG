import type { Module } from "@/lib/types";

export const theNegotiatorsArtModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Power of Leverage",
    description: "Learn to identify and create leverage in any situation, ensuring you always negotiate from a position of strength, not desperation.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "What is Leverage? (It's Not What You Think)",
        content: "Leverage isn't about having a hit song. It's about having options. This lesson redefines leverage for the indie artist and shows you how to build it from day one.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "The BATNA Principle: Your Walk-Away Power",
        content: "Understand and define your Best Alternative To a Negotiated Agreement (BATNA). Knowing when and how to walk away is the most powerful tool you have.",
      },
      {
        id: "lesson-1-3",
        title: "Creating Scarcity and Demand for 'You'",
        content: "Learn how to position your brand, your music, and your skills as a scarce resource that the industry needs, not the other way around.",
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: The Practical Playbook",
    description: "Arm yourself with scripts, templates, and frameworks for the most common negotiations an artist will face.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "The 'No-Nonsense' Email: Commanding Respect",
            content: "Access and dissect a library of email templates for contacting A&Rs, music supervisors, and potential collaborators. Learn to be concise, confident, and impossible to ignore.",
        },
        {
            id: "lesson-2-2",
            title: "Contract Teardowns: Clause by Clause",
            content: "Go beyond the AI analyzer. This module provides a human-led teardown of common performance, licensing, and 360 deals, teaching you the 'why' behind the legalese.",
        },
        {
            id: "lesson-2-3",
            title: "Live Negotiation Drills",
            content: "Participate in simulated negotiation scenarios with instructors and peers. Practice haggling over sync fees, feature verses, and performance slots in a safe, constructive environment.",
            quiz: {
                id: "quiz-3-3",
                title: "Negotiation Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What does BATNA stand for?",
                        questionType: "multiple-choice",
                        options: [
                            "Big Artist Talent Needs Assistance",
                            "Best Alternative To a Negotiated Agreement",
                            "Buy All The New Albums",
                            "Before Arguing, Try Negotiating Anyway"
                        ],
                        correctAnswer: "Best Alternative To a Negotiated Agreement",
                    }
                ]
            }
        }
    ]
  }
];
