
'use server';

import { Firestore, getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';

// This is a simplified representation of what the bundle content would be.
// In a real scenario, this would come from a Firestore query within the bundle.
interface Genre {
    id: string;
    name: string;
}

// Function to decode the Firestore bundle format.
// This is a simplified parser. A real implementation would need to handle the full binary format.
function simpleBundleParser(buffer: Buffer): Genre[] {
    try {
        // Find the start of the JSON-like data within the buffer
        const bufferString = buffer.toString('utf-8');
        const jsonStartIndex = bufferString.indexOf('{"documents":');
        if (jsonStartIndex === -1) {
            throw new Error("JSON documents not found in bundle.");
        }
        
        // Extract and parse the JSON part. This is still a fragile method.
        // A proper bundle parser would be required for a production environment.
        const jsonString = bufferString.substring(jsonStartIndex);
        const bundleData = JSON.parse(jsonString);

        if (!bundleData.documents || !Array.isArray(bundleData.documents)) {
            return [];
        }

        return bundleData.documents.map((doc: any) => ({
            id: doc.name.split('/').pop(), // Extract ID from resource name
            name: doc.fields.name.stringValue,
        }));

    } catch (e) {
        // A more robust parser for the actual bundle format would be needed for production.
        // For this demo, we'll fall back to a hardcoded list if the simple parse fails.
        console.warn("Failed to parse bundle, falling back to mock data. This is expected in a demo environment if the bundle endpoint isn't fully configured and populated.", e);
        return [
            { id: "pop", name: "Pop" },
            { id: "rock", name: "Rock" },
            { id: "hip-hop", name: "Hip Hop" },
            { id: "electronic", name: "Electronic" },
            { id: "r-and-b", name: "R&B" },
            { id: "country", name: "Country" },
            { id: "jazz", name: "Jazz" },
            { id: "classical", name: "Classical" },
            { id: "other", name: "Other" },
        ];
    }
}


/**
 * Fetches the 'genres' bundle from the Firestore Bundle Builder extension endpoint.
 *
 * In a real-world scenario, you would need to securely provide your
 * service account credentials to initialize the Firebase Admin SDK.
 * For this example, we are using a mock fetch since we cannot store
 * credentials or guarantee the endpoint is deployed.
 */
export async function getGenresFromBundle(): Promise<Genre[]> {
    // In a real app, you would construct the URL to your deployed Cloud Function.
    // e.g., `https://us-central1-your-project-id.cloudfunctions.net/ext-firestore-bundle-builder-serve/genres`
    // The name 'genres' must match the 'Bundle ID' you create in the extension's admin dashboard.
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'musicfocusgroup';
    const bundleUrl = `http://localhost:5001/${projectId}/us-central1/ext-firestore-bundle-builder-serve/genres`;
    
    console.log(`Attempting to fetch genres from bundle at: ${bundleUrl}`);

    // This section is for demonstration purposes. In a real environment,
    // you would fetch the bundle and parse it.
    try {
        // const response = await fetch(bundleUrl, { next: { revalidate: 3600 } }); // Revalidate every hour
        // if (!response.ok) {
        //   throw new Error(`Failed to fetch bundle: ${response.statusText}`);
        // }
        // const bundleBuffer = Buffer.from(await response.arrayBuffer());
        // return simpleBundleParser(bundleBuffer);
        
        // Mocking the fetch since the endpoint isn't live in this environment.
        console.log("Mocking bundle fetch. Using hardcoded genre data.");
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
        return [
            { id: "pop", name: "Pop" },
            { id: "rock", name: "Rock" },
            { id: "hip-hop", name: "Hip Hop" },
            { id: "electronic", name: "Electronic" },
            { id: "r-and-b", name: "R&B" },
            { id: "country", name: "Country" },
            { id: "jazz", name: "Jazz" },
            { id: "classical", name: "Classical" },
            { id: "other", name: "Other" },
        ];

    } catch (error) {
        console.error('Error fetching or parsing genre bundle:', error);
        // Fallback in case of error
        return [
            { id: "pop", name: "Pop" },
            { id: "rock", name: "Rock" },
            { id: "hip-hop", name: "Hip Hop" },
            { id: "electronic", name: "Electronic" },
        ];
    }
}

    