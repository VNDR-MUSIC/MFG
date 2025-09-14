import type { Module } from "@/lib/types";

export const publishersGambitModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Foundations of Music Publishing",
    description: "Understand what music publishing is, why it matters, and who the key players are. This module lays the groundwork for controlling your career.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "What is Music Publishing and Why Should You Care?",
        content: "A deep dive into the world of music publishing. Learn the difference between a master recording and a composition, and why owning your publishing is non-negotiable for long-term success.",
        videoUrl: "https://www.youtube.com/embed/oV-dy914JmE",
      },
      {
        id: "lesson-1-2",
        title: "The Two Halves of a Song: Master vs. Composition",
        content: "Every song has two copyrights. This lesson breaks down the rights associated with the sound recording (the master) and the underlying song (the composition). Understanding this is the first step to getting paid correctly.",
      },
      {
        id: "lesson-1-3",
        title: "Key Players: PROs, Publishers, and Administrators",
        content: "Meet the organizations and roles that will become part of your world. Learn what Performing Rights Organizations (PROs) like ASCAP and BMI do, and understand the difference between a full publisher and an administrator.",
        quiz: {
          id: "quiz-1",
          title: "Foundations of Publishing Quiz",
          questions: [
            {
              id: "q1",
              questionText: "What are the two primary copyrights in a piece of music?",
              questionType: "multiple-choice",
              options: [
                "The lyrics and the melody",
                "The master recording and the composition",
                "The performance rights and the mechanical rights",
                "The digital rights and the physical rights"
              ],
              correctAnswer: "The master recording and the composition",
            },
            {
              id: "q2",
              questionText: "Which organization is responsible for collecting performance royalties?",
              questionType: "multiple-choice",
              options: [
                "A record label",
                "A music distributor",
                "A Performing Rights Organization (PRO)",
                "The US Copyright Office"
              ],
              correctAnswer: "A Performing Rights Organization (PRO)",
            },
            {
                id: "q3",
                questionText: "An admin publisher typically takes a smaller percentage of royalties and does not take ownership of the copyright. True or False?",
                questionType: "multiple-choice",
                options: [
                  "True",
                  "False"
                ],
                correctAnswer: "True",
              }
          ]
        }
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Deals, Contracts, and Splits",
    description: "Not all deals are created equal. This module teaches you how to analyze publishing contracts, understand royalty splits, and recognize predatory clauses before you sign.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "Types of Publishing Deals: Full, Co-Pub, and Admin",
            content: "Explore the most common types of publishing deals. We'll break down what each one means for your ownership, control, and income.",
            videoUrl: "https://www.youtube.com/embed/J412h3f7tA0",
        },
        {
            id: "lesson-2-2",
            title: "Decoding the Contract: Key Clauses to Watch For",
            content: "Learn to spot red flags in publishing contracts. We'll cover duration, territory, royalty rates, and reversion clauses so you can negotiate from a position of power.",
        },
        {
            id: "lesson-2-3",
            title: "Songwriter Splits and Split Sheets",
            content: "Collaboration is key in music, but so is getting your splits right. Learn how to properly document songwriting percentages with split sheets to avoid future disputes and lost income.",
        }
    ]
  }
];
