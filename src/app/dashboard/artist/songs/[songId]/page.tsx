
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { ArtistFeedbackDisplay } from '@/components/dashboard/ArtistFeedbackDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, AlertTriangle, Music, Tag, CalendarDays, MessageSquare } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, orderBy, getDocs, Timestamp } from 'firebase/firestore';
import Link from 'next/link';
import type { SongFeedback } from '@/components/dashboard/ListenerReviewForm'; // Assuming this type will be exported

interface SongDetails {
  id: string;
  songTitle: string;
  genre: string;
  lyrics?: string;
  songFileUrl: string;
  artistId: string;
  artistDisplayName: string;
  submittedAt: Timestamp;
  status: string;
  feedbackCount: number;
  tier: string;
}

export default function ArtistSongFeedbackPage() {
  const params = useParams();
  const songId = params.songId as string;
  const { currentUser, userRole, loading: authLoading } = useAuth();
  const [song, setSong] = useState<SongDetails | null>(null);
  const [feedbacks, setFeedbacks] = useState<SongFeedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!songId || !currentUser) {
      if (!authLoading && !currentUser) setError("Please log in to view song details.");
      return;
    }

    const fetchSongAndFeedback = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const songDocRef = doc(db, 'songs', songId);
        const songDocSnap = await getDoc(songDocRef);

        if (!songDocSnap.exists()) {
          setError('Song not found.');
          setIsLoading(false);
          return;
        }

        const songData = { id: songDocSnap.id, ...songDocSnap.data() } as SongDetails;
        
        if (songData.artistId !== currentUser.uid && userRole !== 'admin') { // Assuming admin can view any
          setError('You are not authorized to view this song.');
          setSong(null);
          setIsLoading(false);
          return;
        }
        setSong(songData);

        const feedbackCollectionRef = collection(db, 'songs', songId, 'feedbacks');
        const q = query(feedbackCollectionRef, orderBy('submittedAt', 'desc'));
        const feedbackSnapshot = await getDocs(q);
        const fetchedFeedbacks = feedbackSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as SongFeedback));
        setFeedbacks(fetchedFeedbacks);

      } catch (err: any) {
        console.error("Error fetching song details or feedback:", err);
        setError(err.message || 'Failed to load song details and feedback.');
      } finally {
        setIsLoading(false);
      }
    };

    if (currentUser && !authLoading) {
        fetchSongAndFeedback();
    }
  }, [songId, currentUser, userRole, authLoading]);

  if (authLoading || isLoading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (error) {
    return (
      <AppLayout>
        <div className="text-center py-10">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h1 className="font-headline text-xl font-bold text-destructive mb-3">Error</h1>
          <p className="text-muted-foreground mb-6 text-sm">{error}</p>
          <Button asChild variant="outline">
            <Link href="/dashboard/artist">Back to Artist Dashboard</Link>
          </Button>
        </div>
      </AppLayout>
    );
  }

  if (!song) {
    return (
      <AppLayout>
        <div className="text-center py-10">
          <h1 className="font-headline text-xl font-bold text-primary">Song not found or access denied.</h1>
           <Button asChild variant="outline" className="mt-4">
            <Link href="/dashboard/artist">Back to Artist Dashboard</Link>
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <Button asChild variant="outline" size="sm" className="mb-6">
            <Link href="/dashboard/artist">← Back to Artist Dashboard</Link>
        </Button>

        <Card className="bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl md:text-3xl text-primary">{song.songTitle}</CardTitle>
            <CardDescription className="text-sm">Feedback details for your song.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="flex items-center"><Music className="h-4 w-4 mr-2 text-muted-foreground" /><strong>Genre:</strong> <span className="ml-1">{song.genre}</span></p>
                <p className="flex items-center"><Tag className="h-4 w-4 mr-2 text-muted-foreground" /><strong>Tier:</strong> <span className="ml-1">{song.tier}</span></p>
              </div>
              <div>
                <p className="flex items-center"><CalendarDays className="h-4 w-4 mr-2 text-muted-foreground" /><strong>Submitted:</strong> <span className="ml-1">{new Date(song.submittedAt.seconds * 1000).toLocaleDateString()}</span></p>
                <p className="flex items-center"><MessageSquare className="h-4 w-4 mr-2 text-muted-foreground" /><strong>Status:</strong> <span className="ml-1">{song.status} ({song.feedbackCount} feedback entries)</span></p>
              </div>
            </div>
            {song.lyrics && (
                 <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="lyrics">
                        <AccordionTrigger className="text-sm font-semibold">View Lyrics</AccordionTrigger>
                        <AccordionContent>
                            <pre className="whitespace-pre-wrap text-xs bg-muted/30 p-3 rounded-md">{song.lyrics}</pre>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            )}
             {song.songFileUrl && (
                 <div className="mt-4">
                    <h4 className="text-sm font-semibold mb-2">Listen to Song:</h4>
                    <audio controls src={song.songFileUrl} className="w-full">
                        Your browser does not support the audio element.
                    </audio>
                </div>
            )}
          </CardContent>
        </Card>

        <ArtistFeedbackDisplay feedbacks={feedbacks} isLoading={isLoading} />
      </div>
    </AppLayout>
  );
}

// Helper components for Accordion if not already globally available
// For simplicity, assuming they are available from shadcn/ui
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
