'use server';
/**
 * @fileOverview Analyzes the potential impact of social media posts on an artist's career.
 *
 * - analyzeSocialMediaPost - A function that analyzes a social media post's impact.
 * - SocialMediaImpactAnalysisInput - The input type for the analyzeSocialMediaPost function.
 * - SocialMediaImpactAnalysisOutput - The return type for the analyzeSocialMediaPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SocialMediaImpactAnalysisInputSchema = z.object({
  postContent: z
    .string()
    .describe('The content of the social media post to analyze.'),
  artistPersona: z
    .string()
    .describe(
      'Description of the artist persona, including genre, target audience, and brand image.'
    ),
});
export type SocialMediaImpactAnalysisInput =
  z.infer<typeof SocialMediaImpactAnalysisInputSchema>;

const SocialMediaImpactAnalysisOutputSchema = z.object({
  overallImpact: z
    .string()
    .describe(
      'An overall assessment of the post’s potential impact on the artist’s career (positive, negative, neutral).'
    ),
  brandAlignment: z
    .string()
    .describe(
      'Analysis of how well the post aligns with the artist’s established brand and image.'
    ),
  audienceEngagement: z
    .string()
    .describe(
      'Prediction of how the post will likely resonate with the target audience.'
    ),
  potentialRisks: z
    .string()
    .describe(
      'Identification of any potential risks or negative consequences associated with the post.'
    ),
  recommendations: z
    .string()
    .describe(
      'Recommendations for improving the post or future social media strategy.'
    ),
});
export type SocialMediaImpactAnalysisOutput =
  z.infer<typeof SocialMediaImpactAnalysisOutputSchema>;

export async function analyzeSocialMediaPost(
  input: SocialMediaImpactAnalysisInput
): Promise<SocialMediaImpactAnalysisOutput> {
  return socialMediaImpactAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'socialMediaImpactAnalysisPrompt',
  input: {schema: SocialMediaImpactAnalysisInputSchema},
  output: {schema: SocialMediaImpactAnalysisOutputSchema},
  prompt: `You are a social media marketing expert for musicians.

  Analyze the following social media post and provide an assessment of its potential impact on the artist's career.
  Consider brand alignment, audience engagement, potential risks, and provide recommendations for improvement.

  Artist Persona: {{{artistPersona}}}
  Post Content: {{{postContent}}}

  Provide your analysis based on the following criteria and format:

  Overall Impact: [Positive, Negative, or Neutral]
  Brand Alignment: [Analysis of how well the post aligns with the artist's brand]
  Audience Engagement: [Prediction of how the target audience will respond]
  Potential Risks: [Identification of any potential risks]
  Recommendations: [Suggestions for improvement]`,
});

const socialMediaImpactAnalysisFlow = ai.defineFlow(
  {
    name: 'socialMediaImpactAnalysisFlow',
    inputSchema: SocialMediaImpactAnalysisInputSchema,
    outputSchema: SocialMediaImpactAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
