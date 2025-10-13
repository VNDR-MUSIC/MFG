
import type { Module } from "@/lib/types";

export const publishersGambitModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Foundations of Music Publishing",
    description: "Understand what music publishing is, why it matters, and who the key players are. This module lays the groundwork for controlling your career.",
    terminalLearningObjective: "At the end of this module, the student WILL BE ABLE TO analyze the dual copyright system in music and differentiate the roles of key entities in the publishing ecosystem.",
    enablingObjectives: [
        "Define music publishing and its importance for an artist's long-term career.",
        "Distinguish between the composition copyright (©) and the sound recording copyright (℗).",
        "Identify the primary functions of Performing Rights Organizations (PROs), publishers, and administrators."
    ],
    requiredReading: [
        { title: "All You Need to Know About the Music Business", author: "Donald S. Passman", url: "#" },
        { title: "Music Copyright Explained", author: "U.S. Copyright Office", url: "#" },
        { title: "The Role of PROs in the Digital Age", author: "Music Business Journal", url: "#" },
    ],
    practicalApplication: {
        title: "Royalty Stream Analysis",
        description: "Analyze a provided royalty statement to identify and categorize income from different sources (mechanical, performance, sync)."
    },
    keyTerminology: [
        { term: "Composition (©)", definition: "The underlying musical work (melody, lyrics, harmony), separate from any specific recording of it." },
        { term: "Sound Recording (℗)", definition: "A specific fixation of sounds in a medium, often called the 'master'." },
        { term: "PRO (Performing Rights Organization)", definition: "An organization (e.g., ASCAP, BMI, SESAC) that collects and distributes performance royalties on behalf of songwriters and publishers." },
        { term: "Mechanical Royalty", definition: "Royalties paid to a songwriter for the reproduction of their composition (e.g., on a CD, vinyl, or digital stream)." }
    ],
    lessons: [
      {
        id: "lesson-1-1",
        title: "What is Music Publishing and Why Should You Care?",
        content: "A deep dive into the world of music publishing. Learn the difference between a master recording and a composition, and why owning your publishing is non-negotiable for long-term success.",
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
    terminalLearningObjective: "At the end of this module, the student WILL BE ABLE TO evaluate common publishing agreements and create a legally sound split sheet for a collaborative work.",
    enablingObjectives: [
        "Compare and contrast the terms of administrative, co-publishing, and full publishing deals.",
        "Identify and analyze key clauses in a publishing contract, such as term, territory, and reversion.",
        "Correctly document co-writing ownership percentages using a standard split sheet."
    ],
    requiredReading: [
        { title: "Music, Money, and Success: The Insider's Guide", author: "Jeff and Todd Brabec", url: "#" },
        { title: "Anatomy of a Publishing Deal", author: "Music Law Initiative", url: "#" },
    ],
    practicalApplication: {
        title: "Contract Red-Lining Exercise",
        description: "Given a sample co-publishing agreement, identify and 'red-line' three unfavorable clauses and propose alternative language."
    },
    keyTerminology: [
        { term: "Reversion Clause", definition: "A clause in a contract that dictates when ownership or control of copyrights 'reverts' back to the original writer." },
        { term: "Co-Publishing Deal", definition: "A common deal where the songwriter and the publisher both share in the ownership of the copyright and the publisher's share of the income." },
        { term: "Split Sheet", definition: "A document that details who owns what percentage of a song, signed by all contributing songwriters." },
    ],
    lessons: [
        {
            id: "lesson-2-1",
            title: "Types of Publishing Deals: Full, Co-Pub, and Admin",
            content: "Explore the most common types of publishing deals. We'll break down what each one means for your ownership, control, and income.",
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
