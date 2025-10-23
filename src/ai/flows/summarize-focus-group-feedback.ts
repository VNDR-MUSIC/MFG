
'use server';
/**
 * @fileOverview Summarizes focus group feedback for artists using AI.
 *
 * - summarizeFocusGroupFeedback - A function that summarizes listener feedback.
 * - SummarizeFocusGroupFeedbackInput - The input type for the summarizeFocusGroupFeedback function.
 * - SummarizeFocusGroupFeedbackOutput - The return type for the summarizeFocusGroupFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFocusGroupFeedbackInputSchema = z.object({
  feedback: z
    .string()
    .describe(
      'The complete feedback from the focus group, as a single string. Each piece of feedback should be clearly delineated.'
    ),
  songTitle: z.string().describe('The title of the song being reviewed.'),
  artistName: z.string().describe("The artist's name."),
});
export type SummarizeFocusGroupFeedbackInput = z.infer<
  typeof SummarizeFocusGroupFeedbackInputSchema
>;

const SummarizeFocusGroupFeedbackOutputSchema = z.object({
  overallSummary: z
    .string()
    .describe(
      'A concise, paragraph-long summary of the overall sentiment and key points from the feedback.'
    ),
  positiveThemes: z
    .array(z.string())
    .describe(
      'A list of 3-5 common positive themes or keywords mentioned by listeners (e.g., "Catchy Chorus", "Great Vocals").'
    ),
  constructiveThemes: z
    .array(z.string())
    .describe(
      'A list of 3-5 common constructive themes or areas for improvement (e.g., "Repetitive Structure", "Mix Clarity").'
    ),
  sentimentScore: z
    .number()
    .describe(
      'A calculated sentiment score from 0.0 to 10.0, where 10.0 is overwhelmingly positive. This should be a float.'
    ),
  finalVerdict: z
    .string()
    .describe(
      'A short, impactful final verdict based on the feedback (e.g., "Potential Hit", "Needs Polish", "Strong Niche Appeal").'
    ),
});
export type SummarizeFocusGroupFeedbackOutput = z.infer<
  typeof SummarizeFocusGroupFeedbackOutputSchema
>;

export async function summarizeFocusGroupFeedback(
  input: SummarizeFocusGroupFeedbackInput
): Promise<SummarizeFocusGroupFeedbackOutput> {
  return summarizeFocusGroupFeedbackFlow(input);
}

const summarizeFocusGroupFeedbackPrompt = ai.definePrompt({
  name: 'summarizeFocusGroupFeedbackPrompt',
  input: {schema: SummarizeFocusGroupFeedbackInputSchema},
  output: {schema: SummarizeFocusGroupFeedbackOutputSchema},
  model: 'googleai/gemini-1.5-flash-latest',
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
       {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
       {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
       {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ]
  },
  prompt: `You are an expert A&R assistant for an independent record label called "IMG". Your task is to analyze raw listener feedback for a new song and provide a structured, insightful summary for the artist.

Analyze the following collection of listener feedback for the song "{{songTitle}}" by "{{artistName}}".

Your analysis must be thorough, objective, and presented in the format defined by the output schema.

- For 'overallSummary', synthesize all comments into a cohesive paragraph that captures the general reaction and most important takeaways.
- For 'positiveThemes', identify and extract the most frequently mentioned strengths.
- For 'constructiveThemes', identify and extract the most common points of criticism or areas for improvement.
- For 'sentimentScore', read the room. Quantify the overall positive vs. negative sentiment into a score out of 10. A score of 5.0 is perfectly neutral/mixed. A score of 8.5+ is a very strong signal.
- For 'finalVerdict', provide a concise, executive-level takeaway.

Here is the raw feedback:
---
{{{feedback}}}
---
`,
});

const summarizeFocusGroupFeedbackFlow = ai.defineFlow(
  {
    name: 'summarizeFocusGroupFeedbackFlow',
    inputSchema: SummarizeFocusGroupFeedbackInputSchema,
    outputSchema: SummarizeFocusGroupFeedbackOutputSchema,
  },
  async input => {
    const {output} = await summarizeFocusGroupFeedbackPrompt(input);
    return output!;
  }
);
