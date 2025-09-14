import type { Module } from "@/lib/types";

export const legacyCodeModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Your Art as an Asset",
    description: "Shift your mindset from thinking of your music as just art to understanding it as a valuable, sellable asset.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Catalog Valuation 101",
        content: "Learn the basic formulas the industry uses to value a music catalog. Understand concepts like multiples, royalty streams, and future earnings potential.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "The Master Valuation Calculator",
        content: "A hands-on lesson using the IMG tool to get a rough estimate of your catalog's worth based on your current earnings and growth.",
      },
      {
        id: "lesson-1-3",
        title: "To Sell or Not to Sell: The Strategic Decision",
        content: "Selling your catalog is a major life decision. This lesson covers the pros and cons, tax implications, and strategic reasons why an artist might (or might not) sell their rights.",
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Building Your Digital Archive",
    description: "Preserve your life's work for future generations and ensure your legacy is protected, organized, and accessible.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "The Art of Archiving: Beyond the Hard Drive",
            content: "Learn professional archiving techniques. We'll cover metadata standards, high-resolution file formats, and redundant backup strategies to ensure your work outlives you.",
        },
        {
            id: "lesson-2-2",
            title: "Legacy Builder Toolkit: Organizing Your IP",
            content: "A step-by-step guide to using the Legacy Builder tool to organize all your assets: master recordings, compositions, split sheets, artwork, and legal documents.",
        },
        {
            id: "lesson-2-3",
            title: "Estate Planning for Artists",
            content: "An introduction to the legal and financial steps needed to protect your heirs and ensure your royalties continue to flow to the right people after you're gone. This is about building generational wealth.",
            quiz: {
                id: "quiz-4-3",
                title: "Legacy Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What is a 'multiple' in the context of catalog valuation?",
                        questionType: "multiple-choice",
                        options: [
                            "The number of albums you have released.",
                            "A number multiplied by your annual earnings to estimate your catalog's value.",
                            "The number of band members.",
                            "A type of distribution deal."
                        ],
                        correctAnswer: "A number multiplied by your annual earnings to estimate your catalog's value.",
                    }
                ]
            }
        }
    ]
  }
];
