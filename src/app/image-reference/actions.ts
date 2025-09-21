'use server';

import * as fs from 'fs/promises';
import * as path from 'path';
import {generateImage} from '@/ai/flows/image-generation';
import type {ImagePlaceholder} from '@/lib/placeholder-images';
import { revalidatePath } from 'next/cache';

/**
 * Replaces a placeholder image with an AI-generated one and updates the JSON source.
 * @param imageId The ID of the image to replace.
 * @param prompt The prompt to use for generating the new image.
 * @returns An object indicating success or failure.
 */
export async function replaceImageWithAi(
  imageId: string,
  prompt: string
): Promise<{success: boolean; message: string}> {
  try {
    // 1. Generate the new image using the AI flow
    const generationResult = await generateImage({prompt});
    const newImageUrl = generationResult.imageUrl;

    if (!newImageUrl) {
      throw new Error('AI image generation failed.');
    }

    // 2. Read the placeholder-images.json file
    const jsonPath = path.join(
      process.cwd(),
      'src',
      'lib',
      'placeholder-images.json'
    );
    const fileContent = await fs.readFile(jsonPath, 'utf-8');
    const data: {placeholderImages: ImagePlaceholder[]} = JSON.parse(fileContent);

    // 3. Find and update the image
    let imageFound = false;
    const updatedImages = data.placeholderImages.map(img => {
      if (img.id === imageId) {
        imageFound = true;
        return {
          ...img,
          imageUrl: newImageUrl, // Update the imageUrl
          imageHint: prompt, // Update the hint to the new prompt
        };
      }
      return img;
    });

    if (!imageFound) {
      throw new Error(`Image with ID "${imageId}" not found.`);
    }

    // 4. Write the updated data back to the file
    await fs.writeFile(
      jsonPath,
      JSON.stringify({placeholderImages: updatedImages}, null, 2),
      'utf-8'
    );
    
    // 5. Revalidate the path to ensure Next.js serves the new content
    revalidatePath('/image-reference');
    revalidatePath('/'); // Revalidate other pages that might use the images

    return {
      success: true,
      message: `Successfully updated image for "${imageId}".`,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    console.error('Failed to replace image:', errorMessage);
    return {success: false, message: errorMessage};
  }
}
