"use server";

import {
  getBlockchainAnswer,
  type BlockchainQAInput,
  type BlockchainQAOutput,
} from "@/ai/flows/blockchain-qa";
import { z } from "zod";

const inputSchema = z.object({
  question: z.string(),
});

/**
 * Answers a question about blockchain technology in the context of the music industry.
 * This is a server action and should only be called from server-aware components
 * or other server-side code.
 * @param data The input data for the analysis, containing the user's question.
 * @returns A promise that resolves to the answer.
 * @throws Throws an error if the input data is invalid or if the analysis fails.
 */
export async function getBlockchainAnswerAction(
  data: BlockchainQAInput
): Promise<BlockchainQAOutput> {
  const validatedData = inputSchema.safeParse(data);

  if (!validatedData.success) {
    throw new Error("Invalid input data provided for blockchain Q&A.");
  }

  try {
    const response = await getBlockchainAnswer(validatedData.data);
    return response;
  } catch (error) {
    console.error("Error during blockchain Q&A:", error);
    throw new Error("Failed to get an answer.");
  }
}
