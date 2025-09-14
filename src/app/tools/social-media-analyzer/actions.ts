"use server";

import {
  analyzeSocialMediaPost,
  type SocialMediaImpactAnalysisInput,
  type SocialMediaImpactAnalysisOutput,
} from "@/ai/flows/social-media-impact-analysis";
import { z } from "zod";

const inputSchema = z.object({
  postContent: z.string(),
  artistPersona: z.string(),
});

/**
 * Analyzes a social media post for its potential impact on an artist's career.
 * This is a server action and should only be called from server-aware components
 * or other server-side code.
 * @param data The input data for the analysis, containing post content and artist persona.
 * @returns A promise that resolves to the social media impact analysis output.
 * @throws Throws an error if the input data is invalid or if the analysis fails.
 */
export async function getSocialMediaAnalysis(
  data: SocialMediaImpactAnalysisInput
): Promise<SocialMediaImpactAnalysisOutput> {
  const validatedData = inputSchema.safeParse(data);

  if (!validatedData.success) {
    throw new Error("Invalid input data provided for social media analysis.");
  }

  try {
    const analysis = await analyzeSocialMediaPost(validatedData.data);
    return analysis;
  } catch (error) {
    console.error("Error during social media impact analysis:", error);
    throw new Error("Failed to perform social media analysis.");
  }
}
