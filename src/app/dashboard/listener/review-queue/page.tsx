
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, MailCheck, PlayCircle } from "lucide-react";
import Link from "next/link";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, getDocs, orderBy, Timestamp, where, collectionGroup } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface SongInvite {
  id: string;
  songTitle: string;
  artistName: string;
  genre: string;
  submittedAt: Timestamp;
  status: string;
}

export default function ReviewQueuePage() {
  const { currentUser, authLoading } = useAuth();
  const { toast } = useToast();
  const [songInvites, setSongInvites] = useState<SongInvite[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const fetchSongInvites = async () => {
        setIsLoading(true);
        try {
          const feedbacksRef = collectionGroup(db, 'feedbacks');
          const userFeedbacksQuery = query(feedbacksRef, where('listenerId', '==', currentUser.uid));
          const userFeedbacksSnapshot = await getDocs(userFeedbacksQuery);
          const reviewedSongIds = userFeedbacksSnapshot.docs.map(doc => doc.ref.parent.parent?.id);

          const songsCollectionRef = collection(db, "songs");
          const q = query(
            songsCollectionRef, 
            where("status", "in", ["submitted", "Under Review"]),
            orderBy("submittedAt", "desc")
          );
          const querySnapshot = await getDocs(q);
          const allSongs = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              songTitle: data.songTitle,
              artistName: data.artistDisplayName || 'Unknown Artist',
              genre: data.genre,
              submittedAt: data.submittedAt,
              status: data.status,
            } as SongInvite;
          });

          const unreviewedSongs = allSongs.filter(song => !reviewedSongIds.includes(song.id));
          
          setSongInvites(unreviewedSongs);

        } catch (error) {
          console.error("Error fetching song invites:", error);
          toast({
            title: "Error",
            description: "Could not fetch song invites. Please try again later.",
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      };
      fetchSongInvites();
    } else if (!authLoading) {
      setIsLoading(false);
    }
  }, [currentUser, authLoading, toast]);

  if (isLoading || authLoading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2 flex items-center gap-3">
            <MailCheck /> Review Queue
          </h1>
          <p className="text-muted-foreground text-base">These songs are awaiting your expert feedback.</p>
        </section>

        {songInvites.length > 0 ? (
            <div className="space-y-4">
              {songInvites.map((invite) => (
                <Card key={invite.id} className="bg-card">
                  <CardHeader>
                    <CardTitle className="font-headline text-lg">{invite.songTitle}</CardTitle>
                    <CardDescription className="text-sm">by {invite.artistName} - Genre: {invite.genre}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      Submitted: {new Date(invite.submittedAt.seconds * 1000).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-muted-foreground">Status: {invite.status}</p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild size="sm">
                        <Link href={`/dashboard/listener/review/${invite.id}`}>
                            <PlayCircle className="mr-2 h-4 w-4"/> Listen & Review
                        </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground mb-4 text-sm">Your review queue is empty. Check back soon for new music!</p>
            </Card>
          )}
      </div>
    </AppLayout>
  );
}
