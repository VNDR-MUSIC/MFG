import type { Module } from "@/lib/types";

export const blockchainBanditModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Bare-Knuckle Basics",
    description: "No jargon, no fluff. This is the essential breakdown of what blockchain is and why it's a weapon for independent artists.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "What is a Blockchain? (The Unchangeable Receipt)",
        content: "Think of it as a public, digital receipt book that's copied across thousands of computers. Once a transaction is recorded, it's permanent and can't be altered. This creates trust without needing a middleman like a bank or a label.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: "lesson-1-2",
        title: "What is Cryptocurrency? (Digital Cash for the Underground)",
        content: "It's internet money. Instead of dollars, you use tokens. The blockchain (that unchangeable receipt book) keeps track of who has what. You can use it to buy, sell, or trade directly with fans, collaborators, or anyone else, instantly, with no bank.",
      },
      {
        id: "lesson-1-3",
        title: "How is it Secure? (Cryptography & The Chain)",
        content: "Every transaction is mathematically locked to the one before it, forming a 'chain'. Breaking this chain is practically impossible. It's security by the community, for the community, not by a single company.",
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: The Artist's Arsenal in Web3",
    description: "Move beyond theory. Learn the practical tools and strategies that are available to you right now.",
    lessons: [
        {
            id: "lesson-2-1",
            title: "NFTs: Beyond the Hype (Digital Merch & True Ownership)",
            content: "An NFT is just a receipt on the blockchain that says you own a specific digital item. We'll show you how to use NFTs as limited edition digital merch, VIP passes, or even a way to sell shares of your song royalties.",
        },
        {
            id: "lesson-2-2",
            title: "Social Tokens & DAOs: Building Your Own Economy",
            content: "Learn how to create your own 'artist token' to reward true fans. We'll also touch on DAOs (Decentralized Autonomous Organizations) - think of it as a fan club that has a shared bank account and votes on decisions. Your fans become your partners.",
        },
        {
            id: "lesson-2-3",
            title: "Smart Contracts: Your Automated Handshake",
            content: "A smart contract is a simple deal that executes itself automatically when the terms are met. Example: 'When this song gets 100,000 streams, automatically pay the feature artist 20% of the earnings.' No more chasing invoices.",
            quiz: {
                id: "quiz-1-3",
                title: "Web3 for Artists Quiz",
                questions: [
                    {
                        id: "q1",
                        questionText: "What is the primary function of a blockchain in the context of music?",
                        questionType: "multiple-choice",
                        options: [
                            "To make music sound better.",
                            "To provide a secure and transparent ledger of ownership and transactions.",
                            "To automatically master your tracks.",
                            "To replace all streaming services."
                        ],
                        correctAnswer: "To provide a secure and transparent ledger of ownership and transactions.",
                    },
                     {
                        id: "q2",
                        questionText: "An NFT is best described as:",
                        questionType: "multiple-choice",
                        options: [
                            "A type of cryptocurrency.",
                            "A digital image of a monkey.",
                            "A verifiable, digital certificate of ownership for an asset.",
                            "A social media platform."
                        ],
                        correctAnswer: "A verifiable, digital certificate of ownership for an asset.",
                    }
                ]
            }
        }
    ]
  }
];
