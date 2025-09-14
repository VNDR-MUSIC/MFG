'use server';
/**
 * @fileOverview Answers questions about blockchain in the context of the music industry.
 *
 * - getBlockchainAnswer - A function that answers a blockchain-related question.
 * - BlockchainQAInput - The input type for the getBlockchainAnswer function.
 * - BlockchainQAOutput - The return type for the getBlockchainAnswer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BlockchainQAInputSchema = z.object({
  question: z.string().describe('The user’s question about blockchain.'),
});
export type BlockchainQAInput = z.infer<typeof BlockchainQAInputSchema>;

const BlockchainQAOutputSchema = z.object({
  answer: z
    .string()
    .describe('A simple, easy-to-understand answer to the question.'),
});
export type BlockchainQAOutput = z.infer<typeof BlockchainQAOutputSchema>;

export async function getBlockchainAnswer(
  input: BlockchainQAInput
): Promise<BlockchainQAOutput> {
  return blockchainQAFlow(input);
}

const prompt = ai.definePrompt({
  name: 'blockchainQAPrompt',
  input: {schema: BlockchainQAInputSchema},
  output: {schema: BlockchainQAoutSchema},
  prompt: `You are an expert on blockchain technology, specializing in its application within the music industry for independent artists.

  A student has asked the following question:
  "{{{question}}}"

  Your task is to answer this question in a simple, clear, and encouraging way. Avoid jargon where possible, or explain it in plain English.
  Relate your answer to how an independent artist can use this technology to their advantage.

  Base your answer on the following core concepts:
  - What is a Blockchain? A public, digital, and unchangeable ledger.
  - What is Cryptocurrency? Digital money for direct transactions.
  - How is it Secure? Through cryptography and a decentralized chain of transactions.
  - How can artists use it? For things like exclusive mentorships, focus groups, special merch drops, and collaborations.

  Provide a direct answer to the user's question.`,
});

const blockchainQAFlow = ai.defineFlow(
  {
    name: 'blockchainQAFlow',
    inputSchema: BlockchainQAInputSchema,
    outputSchema: BlockchainQAOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
