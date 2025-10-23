
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { EyeIcon, ListMusic, Loader2 } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface Song {
  id: string;
  songTitle: string;
  status: string;
  feedbackCount: number;
  genre: string;
  submittedAt: Timestamp;
}

export default function MySongsPage() {
  const { currentUser, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const fetchData = async () => {
        setIsLoading(true);
        try {
          const songsCollectionRef = collection(db, "songs");
          const q = query(
            songsCollectionRef,
            where("artistId", "==", currentUser.uid),
            orderBy("submittedAt", "desc")
          );
          const querySnapshot = await getDocs(q);
          const fetchedSongs = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          })) as Song[];
          setSongs(fetchedSongs);
        } catch (error) {
          console.error("Error fetching songs:", error);
          toast({
            title: "Error",
            description: "Could not fetch your songs. Please try again later.",
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      };
      fetchData();
    } else if (!authLoading) {
        setIsLoading(false);
    }
  }, [currentUser, authLoading, toast]);

  const getFeedbackSummary = (song: Song) => {
    if (song.feedbackCount > 0) {
        return `${song.feedbackCount} comment${song.feedbackCount === 1 ? '' : 's'}`;
    }
    if (song.status.toLowerCase().includes("submitted") || song.status.toLowerCase().includes("review")) {
        return "Awaiting feedback";
    }
    return "No feedback yet";
  };
  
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
            <ListMusic /> My Submitted Songs
          </h1>
          <p className="text-muted-foreground text-base">View and manage all the tracks you've submitted for feedback.</p>
        </section>

        {songs.length > 0 ? (
            <div className="space-y-4">
              {songs.map((song) => (
                <Card key={song.id} className="bg-card flex flex-col md:flex-row justify-between items-start md:items-center p-4 gap-4">
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-foreground">{song.songTitle}</h3>
                    <p className="text-xs text-muted-foreground">Genre: {song.genre}</p>
                    <p className="text-xs text-muted-foreground">Status: <span className="font-medium">{song.status}</span></p>
                    <p className="text-xs text-muted-foreground">Feedback: {getFeedbackSummary(song)}</p>
                    <p className="text-xs text-muted-foreground">Submitted: {new Date(song.submittedAt.seconds * 1000).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2 mt-2 md:mt-0 self-start md:self-center">
                    <Button asChild variant="outline" size="sm">
                        <Link href={`/dashboard/artist/songs/${song.id}`}>
                            <EyeIcon className="mr-2 h-4 w-4" /> View Details
                        </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
        ) : (
             <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground mb-4 text-sm">You haven't submitted any songs yet.</p>
              <Button asChild>
                <Link href="/dashboard/artist">Submit Your First Song</Link>
              </Button>
            </Card>
        )}
      </div>
    </AppLayout>
  );
}
