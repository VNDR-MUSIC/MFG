'use server';
/**
 * @fileOverview An AI agent that provides a professional critique of a song.
 *
 * - critiqueSong - A function that handles the song critique process.
 * - CritiqueSongInput - The input type for the critiqueSong function.
 * - CritiqueSongOutput - The return type for the critiqueSong function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getDownloadURL, ref } from 'firebase/storage';
import { storage } from '@/lib/firebase';

const CritiqueSongInputSchema = z.object({
  songTitle: z.string().describe('The title of the song.'),
  artistName: z.string().describe("The artist's name."),
  genre: z.string().describe('The genre of the song.'),
  lyrics: z.string().optional().describe('The lyrics of the song.'),
  storagePath: z.string().describe('The path to the song file in Firebase Storage.'),
});
export type CritiqueSongInput = z.infer<typeof CritiqueSongInputSchema>;

const CritiqueSongOutputSchema = z.object({
  overallRating: z.number().describe('A score from 1 to 5 representing the overall quality of the song.'),
  productionQualityRating: z.number().describe('A score from 1 to 5 for the production quality.'),
  commercialPotentialRating: z.number().describe('A score from 1 to 5 for the commercial potential.'),
  pros: z.string().describe('A detailed analysis of the strengths of the song, covering various musical aspects. Provide this as a single paragraph.'),
  cons: z.string().describe('A detailed analysis of the weaknesses or areas for improvement in the song. Provide this as a single paragraph.'),
});
export type CritiqueSongOutput = z.infer<typeof CritiqueSongOutputSchema>;

const critiqueSongFlow = ai.defineFlow(
  {
    name: 'critiqueSongFlow',
    inputSchema: CritiqueSongInputSchema,
    outputSchema: CritiqueSongOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'critiqueSongPrompt',
      input: {
          schema: z.object({
            songTitle: z.string(),
            artistName: z.string(),
            genre: z.string(),
            lyrics: z.string().optional(),
            audioDataUri: z.string().describe("The song audio file as a data URI."),
        })
      },
      output: {schema: CritiqueSongOutputSchema},
      model: 'googleai/gemini-1.5-flash-latest',
      prompt: `You are an expert A&R professional and music critic. Your task is to provide a thorough, objective, and constructive critique of a new song.

Analyze the song "{{songTitle}}" by "{{artistName}}" in the genre of "{{genre}}".

Listen to the audio provided and analyze the provided lyrics.

Your critique should be structured into the following sections, formatted according to the output schema:
1.  **Overall Rating (1-5):** Your overall impression of the song.
2.  **Production Quality Rating (1-5):** How well is the song mixed and mastered? Is the sound clear and professional?
3.  **Commercial Potential Rating (1-5):** Do you think this song could be a hit? Does it have radio or playlist potential?
4.  **Pros (What they liked):** Write a detailed paragraph highlighting the strengths. Cover instrumentation, melody, vocals, rhythm, and overall vibe. Be specific (e.g., "The bassline in the second verse is particularly effective...").
5.  **Cons (What could be improved):** Write a detailed paragraph on areas for improvement. Be constructive. Cover structure, arrangement, lyrics, or any elements that could be stronger (e.g., "The song's structure feels a bit repetitive after the second chorus; consider adding a bridge...").

Here is the audio:
{{media url=audioDataUri}}

{{#if lyrics}}
Here are the lyrics:
---
{{{lyrics}}}
---
{{/if}}
`,
    });

    // Get a download URL for the song file
    const songRef = ref(storage, input.storagePath);
    const downloadURL = await getDownloadURL(songRef);

    // Fetch the audio file and convert it to a data URI
    const response = await fetch(downloadURL);
    if (!response.ok) {
        throw new Error(`Failed to fetch audio file: ${response.statusText}`);
    }
    const audioBuffer = await response.arrayBuffer();
    const audioBase64 = Buffer.from(audioBuffer).toString('base64');
    const mimeType = response.headers.get('content-type') || 'audio/mpeg';
    const audioDataUri = `data:${mimeType};base64,${audioBase64}`;

    const {output} = await prompt({
        ...input,
        audioDataUri: audioDataUri,
    });
    return output!;
  }
);

export async function critiqueSong(
  input: CritiqueSongInput
): Promise<CritiqueSongOutput> {
  return critiqueSongFlow(input);
}
