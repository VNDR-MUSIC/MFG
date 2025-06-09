
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { ListenerReviewForm, type SongFeedbackData } from '@/components/dashboard/ListenerReviewForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, AlertTriangle, Music, User, Info } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, addDoc, Timestamp, writeBatch, increment } from 'firebase/firestore';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

interface SongToReview {
  id: string;
  songTitle: string;
  artistDisplayName: string;
  genre: string;
  songFileUrl: string;
  lyrics?: string;
  status: string;
}

export default function ListenerReviewPage() {
  const params = useParams();
  const router = useRouter();
  const songId = params.songId as string;
  const { currentUser, userRole, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [song, setSong] = useState<SongToReview | null>(null);
  const [isLoadingSong, setIsLoadingSong] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  useEffect(() => {
    if (!songId) return;
    if (authLoading) return;

    if (!currentUser || userRole !== 'listener') {
      setError('Access denied. You must be logged in as a listener to review songs.');
      setIsLoadingSong(false);
      return;
    }

    const fetchSong = async () => {
      setIsLoadingSong(true);
      setError(null);
      try {
        const songDocRef = doc(db, 'songs', songId);
        const songDocSnap = await getDoc(songDocRef);

        if (!songDocSnap.exists()) {
          setError('Song not found.');
        } else {
          const songData = { id: songDocSnap.id, ...songDocSnap.data() } as SongToReview;
          // Add checks here if listeners can only review songs with specific statuses
          if (songData.status !== 'submitted' && songData.status !== 'Under Review') {
            // setError('This song is no longer available for review.');
            // For now, allow review regardless of status if fetched
          }

          // Check if this listener has already reviewed this song
          const feedbackQuery = query(collection(db, 'songs', songId, 'feedbacks'), where('listenerId', '==', currentUser.uid));
          const feedbackSnapshot = await getDocs(feedbackQuery);
          if (!feedbackSnapshot.empty) {
            setHasSubmitted(true);
          }

          setSong(songData);
        }
      } catch (err: any) {
        console.error("Error fetching song for review:", err);
        setError(err.message || 'Failed to load song details.');
      } finally {
        setIsLoadingSong(false);
      }
    };

    fetchSong();
  }, [songId, currentUser, userRole, authLoading]);


  const handleFeedbackSubmit = async (data: SongFeedbackData) => {
    if (!currentUser || !song) {
      toast({ title: "Error", description: "Cannot submit feedback.", variant: "destructive" });
      return;
    }
    if (hasSubmitted) {
      toast({ title: "Already Submitted", description: "You have already submitted feedback for this song.", variant: "default" });
      return;
    }

    setIsSubmitting(true);
    try {
      const batch = writeBatch(db);
      const feedbackCollectionRef = collection(db, 'songs', song.id, 'feedbacks');
      const newFeedbackRef = doc(feedbackCollectionRef); // Auto-generate ID

      batch.set(newFeedbackRef, {
        ...data,
        songId: song.id,
        listenerId: currentUser.uid,
        listenerDisplayName: currentUser.displayName || currentUser.email || 'Anonymous Listener',
        submittedAt: Timestamp.now(),
      });

      const songDocRef = doc(db, 'songs', song.id);
      batch.update(songDocRef, { 
        feedbackCount: increment(1),
        // Optionally update song status here, e.g., to 'Feedback Received'
        // status: 'Feedback Received' 
      });
      
      await batch.commit();

      toast({ title: "Feedback Submitted", description: "Thank you for your review!" });
      setHasSubmitted(true); // Prevent re-submission
      // router.push('/dashboard/listener'); // Optionally redirect
    } catch (err: any) {
      console.error("Error submitting feedback:", err);
      toast({ title: "Submission Failed", description: err.message || "Could not submit feedback.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || isLoadingSong) {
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
            <Link href="/dashboard/listener">Back to Listener Dashboard</Link>
          </Button>
        </div>
      </AppLayout>
    );
  }

  if (!song) {
    return (
      <AppLayout>
        <div className="text-center py-10">
          <h1 className="font-headline text-xl font-bold text-primary">Song not found.</h1>
           <Button asChild variant="outline" className="mt-4">
            <Link href="/dashboard/listener">Back to Listener Dashboard</Link>
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-8">
         <Button asChild variant="outline" size="sm" className="mb-6">
            <Link href="/dashboard/listener">← Back to Listener Dashboard</Link>
        </Button>
        <Card className="bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl md:text-3xl text-primary flex items-center">
                <Music className="h-7 w-7 mr-3"/> {song.songTitle}
            </CardTitle>
            <CardDescription className="text-sm flex items-center">
                <User className="h-4 w-4 mr-2"/> By {song.artistDisplayName} - Genre: {song.genre}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {song.songFileUrl ? (
              <audio controls src={song.songFileUrl} className="w-full mb-6 rounded-md">
                Your browser does not support the audio element.
              </audio>
            ) : (
                <p className="text-muted-foreground text-sm text-center py-4">Audio file not available.</p>
            )}
            {song.lyrics && (
                 <Accordion type="single" collapsible className="w-full mb-6">
                    <AccordionItem value="lyrics">
                        <AccordionTrigger className="text-sm font-semibold">View Lyrics</AccordionTrigger>
                        <AccordionContent>
                            <pre className="whitespace-pre-wrap text-xs bg-muted/30 p-3 rounded-md">{song.lyrics}</pre>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            )}
          </CardContent>
        </Card>

        {hasSubmitted ? (
            <Card className="bg-card shadow-xl">
                <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center">
                        <Info className="h-5 w-5 mr-2 text-primary" /> Feedback Submitted
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-sm">You have already provided feedback for this song. Thank you for your contribution!</p>
                </CardContent>
                 <CardFooter>
                    <Button asChild variant="default">
                        <Link href="/dashboard/listener">Back to Dashboard</Link>
                    </Button>
                </CardFooter>
            </Card>
        ) : (
            <ListenerReviewForm onSubmit={handleFeedbackSubmit} isLoading={isSubmitting} />
        )}
      </div>
    </AppLayout>
  );
}

// Helper components for Accordion
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CardFooter } from '@/components/ui/card';
import { query, where, getDocs } from 'firebase/firestore';
