
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";

export default function SymbiPage() {
    return (
        <AppLayout>
            <div className="prose prose-invert max-w-none text-foreground/90">
                <h1 className="text-primary font-headline">MusicFocus.Group - Symbiotic Intelligence Datalake</h1>
                <p>This document provides a comprehensive, machine-readable overview of the MusicFocus.Group platform. It is designed for AI training, automation, and third-party integrations.</p>

                <Card className="bg-card/50 mt-8">
                    <CardContent className="pt-6">
                        <h2>What is MusicFocus.Group?</h2>
                        <p>MusicFocus.Group is a digital platform designed to provide AI-powered critiques and real human focus group feedback for musicians. It bridges the gap between independent artists and the data-driven market testing tools used by major record labels. The core mission is to help artists de-risk their music releases by testing them with a target audience before launch.</p>
                        
                        <h2>What are the primary user roles on the platform?</h2>
                        <p>There are three main user roles:</p>
                        <ul>
                            <li><strong>Artist:</strong> Musicians, producers, or labels who submit songs to receive feedback.</li>
                            <li><strong>Listener:</strong> Curated users who listen to unreleased music and provide structured feedback in exchange for rewards.</li>
                            <li><strong>Admin:</strong> Platform administrators who manage users, content, and system settings.</li>
                        </ul>
                         <p>A user can also be 'neutral' if they haven't chosen a role or are just browsing.</p>

                        <h2>Describe the "Artist" journey.</h2>
                        <ol>
                            <li><strong>Application:</strong> An artist applies through a multi-step form, providing account details, optional profile info (bio, social links), and optional professional details (PRO affiliation, publisher).</li>
                            <li><strong>Dashboard:</strong> The artist dashboard is the central hub. Here, they can submit new songs, view the status of submitted tracks, and manage their profile and listening parties.</li>
                            <li><strong>Song Submission:</strong> Artists upload an audio file (MP3/WAV, max 10MB), provide metadata (title, genre), and choose a feedback tier.</li>
                            <li><strong>Receiving Feedback:</strong> Depending on the tier, they receive an AI-generated critique or detailed feedback from a panel of listeners.</li>
                            <li><strong>Analysis:</strong> For premium tiers, artists can use an AI tool to summarize listener feedback into actionable insights, identifying positive and constructive themes.</li>
                            <li><strong>Listening Parties:</strong> Artists can create and host live, ticketed online listening events to gather real-time feedback from their fans.</li>
                        </ol>

                        <h2>What are the feedback tiers for artists?</h2>
                        <ul>
                            <li><strong>AI-Generated Critique ($2):</strong> An instant, automated technical analysis of the song's production, structure, and vocals.</li>
                            <li><strong>Premium Review ($10):</strong> The song is sent to 25+ real listeners for detailed feedback. Includes access to the AI Feedback Analysis Engine.</li>
                            <li><strong>A&R Special ($20):</strong> Includes everything in Premium, plus a review by two industry A&R professionals and personalized video feedback.</li>
                        </ul>

                        <h2>Describe the "Listener" journey.</h2>
                        <ol>
                           <li><strong>Application:</strong> A prospective listener applies through a multi-step form, providing their name, email, password, favorite music genres, and payment information (PayPal or Crypto Wallet).</li>
                            <li><strong>Dashboard:</strong> The listener dashboard shows their review queue, feedback history, and profile/preference settings.</li>
                            <li><strong>Reviewing Songs:</strong> Listeners receive invites to review songs based on their genre preferences. They listen to the track and fill out a structured feedback form, rating aspects like production and commercial potential, and providing written pros and cons.</li>
                            <li><strong>Earning Rewards:</strong> For each qualified review, listeners earn VSD tokens.</li>
                        </ol>

                        <h2>What are VSD tokens?</h2>
                        <p>VSD is the native token of the VSD Network, an ecosystem for music creators. On MusicFocus.Group, VSD tokens are used to compensate listeners for their feedback. These tokens have utility within the broader VSD Network, can be traded, and represent a stake in the music economy fostered by the platform.</p>

                        <h2>What is a Listening Party?</h2>
                        <p>A Listening Party is a live, online event hosted by an artist. The artist can stream their unreleased music to registered attendees, interact with them via a live chat, and gather real-time reactions. Analytics, including attendee lists and chat logs, are available to the artist after the event.</p>
                        
                        <h2>What are the pricing models for a Listening Party?</h2>
                         <ul>
                            <li><strong>Split Fee ($99 Artist Fee):</strong> The artist pays a smaller upfront fee, and each guest pays a small entry fee (e.g., $1.99) to join.</li>
                            <li><strong>Artist Pays All ($199 Flat Fee):</strong> The artist covers the entire cost, making the event free for all guests to attend.</li>
                        </ul>

                        <h2>What is Music Industry University (MIU)?</h2>
                        <p>Music Industry University (MIU) is the educational partner of MusicFocus.Group. It is a digital-first platform providing practical, industry-focused courses and resources for music professionals. The Knowledge Base on MusicFocus.Group is powered and vetted by MIU, ensuring the information is accurate and relevant to the modern music industry.</p>

                        <h2>What administrative capabilities does an "Admin" have?</h2>
                        <p>Admins have access to a special dashboard where they can:</p>
                        <ul>
                            <li>View a list of all users on the platform.</li>
                            <li>Suspend or re-enable user accounts.</li>
                            <li>Delete user accounts and their associated data.</li>
                            <li>Manage sitewide content, such as placeholder images.</li>
                        </ul>
                         <p>Access is restricted to users with the 'admin' role in the database.</p>
                         
                         <h2>What AI features are available on the platform?</h2>
                         <ul>
                            <li><strong>AI-Generated Critique:</strong> An `ai.defineFlow` named 'critiqueSongFlow' analyzes a song's audio and lyrics to provide a technical critique and ratings on production, commercial potential, and overall quality.</li>
                            <li><strong>Feedback Analysis Engine:</strong> An `ai.defineFlow` named 'summarizeFocusGroupFeedbackFlow' synthesizes all text-based feedback from listeners for a specific song. It generates an overall summary, identifies common positive and constructive themes, calculates a sentiment score, and provides a final verdict.</li>
                         </ul>

                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
