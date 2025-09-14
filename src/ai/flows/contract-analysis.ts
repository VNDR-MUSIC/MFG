'use server';
/**
 * @fileOverview Analyzes music industry contracts to identify risks and simplify terms.
 *
 * - analyzeContract - A function that analyzes a contract.
 * - ContractAnalysisInput - The input type for the analyzeContract function.
 * - ContractAnalysisOutput - The return type for the analyzeContract function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContractAnalysisInputSchema = z.object({
  contractText: z
    .string()
    .describe('The full text of the music contract to be analyzed.'),
});
export type ContractAnalysisInput = z.infer<typeof ContractAnalysisInputSchema>;

const RiskSchema = z.object({
  clause: z.string().describe('The exact clause or phrase that poses a risk.'),
  risk: z
    .string()
    .describe(
      'A clear explanation of the potential risk associated with the clause.'
    ),
  suggestion: z
    .string()
    .describe(
      'A suggestion on how to mitigate the risk or what to negotiate.'
    ),
});

const TermSchema = z.object({
  term: z.string().describe('The legal term identified in the contract.'),
  explanation: z
    .string()
    .describe('A simple, easy-to-understand explanation of the term.'),
});

const ContractAnalysisOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A high-level, easy-to-understand summary of the contract’s purpose and key terms.'
    ),
  potentialRisks: z
    .array(RiskSchema)
    .describe(
      'An array of potential risks, predatory clauses, or unfavorable terms found in the contract.'
    ),
  keyTerms: z
    .array(TermSchema)
    .describe(
      'An array of important legal terms found in the contract, with simple explanations.'
    ),
});
export type ContractAnalysisOutput =
  z.infer<typeof ContractAnalysisOutputSchema>;

export async function analyzeContract(
  input: ContractAnalysisInput
): Promise<ContractAnalysisOutput> {
  return contractAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contractAnalysisPrompt',
  input: {schema: ContractAnalysisInputSchema},
  output: {schema: ContractAnalysisOutputSchema},
  prompt: `You are an expert music industry lawyer who specializes in helping independent artists.
  Your task is to analyze the provided music contract and identify any predatory clauses or potential risks.
  You must break down complex legal jargon into simple, easy-to-understand terms for the artist.

  Contract Text:
  {{{contractText}}}

  Please provide the following analysis:
  1. A brief summary of what the contract is for.
  2. A list of potential risks, highlighting the exact clause, explaining the risk, and suggesting a course of action.
  3. A list of key legal terms and their simplified explanations.

  Focus on clauses related to copyright ownership, royalty splits, contract duration, exclusivity, and any other terms that could negatively impact an independent artist's career.`,
});

const contractAnalysisFlow = ai.defineFlow(
  {
    name: 'contractAnalysisFlow',
    inputSchema: ContractAnalysisInputSchema,
    outputSchema: ContractAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
