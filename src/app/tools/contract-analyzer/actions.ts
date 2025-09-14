"use server";

import {
  analyzeContract,
  type ContractAnalysisInput,
  type ContractAnalysisOutput,
} from "@/ai/flows/contract-analysis";
import { z } from "zod";

const inputSchema = z.object({
  contractText: z.string(),
});

/**
 * Analyzes a music contract for potential risks and summarizes its content.
 * This is a server action and should only be called from server-aware components
 * or other server-side code.
 * @param data The input data for the analysis, containing the contract text.
 * @returns A promise that resolves to the contract analysis output.
 * @throws Throws an error if the input data is invalid or if the analysis fails.
 */
export async function getContractAnalysis(
  data: ContractAnalysisInput
): Promise<ContractAnalysisOutput> {
  const validatedData = inputSchema.safeParse(data);

  if (!validatedData.success) {
    throw new Error("Invalid input data provided for contract analysis.");
  }

  try {
    const analysis = await analyzeContract(validatedData.data);
    return analysis;
  } catch (error) {
    console.error("Error during contract analysis:", error);
    throw new Error("Failed to perform contract analysis.");
  }
}
