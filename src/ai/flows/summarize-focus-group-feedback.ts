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
  feedback: z.string().describe('The complete feedback from the focus group.'),
  songTitle: z.string().describe('The title of the song being reviewed.'),
});
export type SummarizeFocusGroupFeedbackInput = z.infer<
  typeof SummarizeFocusGroupFeedbackInputSchema
>;

const SummarizeFocusGroupFeedbackOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the focus group feedback.'),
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
  prompt: `You are an AI assistant helping artists understand feedback on their songs.
  Summarize the following focus group feedback for the song "{{songTitle}}".
  Provide a concise summary that captures the overall sentiment and key areas for improvement.
  Feedback: {{{feedback}}}`,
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
