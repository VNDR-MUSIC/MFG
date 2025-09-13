
import { NextResponse } from 'next/server';

/**
 * This is a sample API Bridge route.
 * It demonstrates how to create a server-side proxy to interact with external APIs.
 * This is useful for hiding API keys, managing CORS, or pre-processing data.
 *
 * To use this route, send a POST request to /api/bridge with a JSON body.
 * Example:
 * fetch('/api/bridge', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({ message: 'Hello from client' })
 * })
 */

export async function POST(request: Request) {
  try {
    const clientData = await request.json();

    // Example: Forwarding the request to an external placeholder API
    // In a real-world scenario, you would use your secret API key here.
    const externalApiUrl = 'https://jsonplaceholder.typicode.com/posts';
    const apiResponse = await fetch(externalApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${process.env.YOUR_SECRET_API_KEY}`
      },
      body: JSON.stringify({
        title: 'API Bridge Request',
        body: clientData.message || 'No message provided',
        userId: 1,
      }),
    });

    if (!apiResponse.ok) {
      throw new Error(`External API responded with status: ${apiResponse.status}`);
    }

    const data = await apiResponse.json();

    // Return the response from the external API to the client
    return NextResponse.json({ success: true, data });

  } catch (error: any) {
    console.error('API Bridge Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
