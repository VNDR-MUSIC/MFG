
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Users, Headphones, Loader2, ShoppingCart, Edit3 } from "lucide-react";
import Link from "next/link";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface Song {
  id: string;
  songTitle: string;
  artistDisplayName: string;
  genre: string;
  submittedAt: Timestamp;
}

export default function NeutralDashboardPage() {
  const { currentUser, userRole } = useAuth();
  const { toast } = useToast();
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoadingSongs, setIsLoadingSongs] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const fetchSongs = async () => {
        setIsLoadingSongs(true);
        try {
          const songsCollectionRef = collection(db, "songs");
          const q = query(songsCollectionRef, orderBy("submittedAt", "desc"));
          const querySnapshot = await getDocs(q);
          const fetchedSongs = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              songTitle: data.songTitle,
              artistDisplayName: data.artistDisplayName || 'Unknown Artist',
              genre: data.genre,
              submittedAt: data.submittedAt,
            } as Song;
          });
          setSongs(fetchedSongs);
        } catch (error) {
          console.error("Error fetching songs:", error);
          toast({
            title: "Error",
            description: "Could not fetch songs for browsing. Please try again later.",
            variant: "destructive",
          });
        } finally {
          setIsLoadingSongs(false);
        }
      };
      fetchSongs();
    } else {
      setIsLoadingSongs(false);
    }
  }, [currentUser, toast]);

  if (!currentUser && !isLoadingSongs) {
     return (
        <AppLayout>
            <div className="text-center py-10">
                <h1 className="font-headline text-2xl font-bold text-primary mb-4">Access Denied</h1>
                <p className="text-muted-foreground mb-6 text-sm">Please log in to view this page.</p>
                <Button asChild><Link href="/login">Login</Link></Button>
            </div>
        </AppLayout>
     )
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Welcome to SongSmith Analytics!</h1>
          <p className="text-muted-foreground text-base">
            You're currently in browse mode. Explore submitted songs or choose your path.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center"><Users className="mr-2 text-accent h-5 w-5" /> Become an Artist</CardTitle>
              <CardDescription className="text-sm">Submit your songs, get detailed feedback, and use AI summaries to refine your music.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-xs text-muted-foreground mb-4">Ready to take your music to the next level?</p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="/pricing">View Artist Plans & Pricing</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center"><Headphones className="mr-2 text-accent h-5 w-5" /> Become a Listener</CardTitle>
              <CardDescription className="text-sm">Listen to new music, provide valuable feedback to artists, and help shape future hits.</CardDescription>
            </CardHeader>
             <CardContent>
                <p className="text-xs text-muted-foreground mb-4">Share your musical insights and preferences.</p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" variant="outline">
                 {/* Link to a future listener sign-up/preferences page */}
                <Link href="/dashboard/listener/preferences">Set Listener Preferences (Coming Soon)</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-6 flex items-center">
            <Music className="h-6 w-6 mr-3 text-primary" /> Recently Submitted Songs (Browse Mode)
          </h2>
          {isLoadingSongs ? (
             <div className="flex justify-center items-center h-40">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : songs.length > 0 ? (
            <div className="space-y-4">
              {songs.map((song) => (
                <Card key={song.id} className="bg-card">
                  <CardHeader>
                    <CardTitle className="font-headline text-lg">{song.songTitle}</CardTitle>
                    <CardDescription className="text-sm">by {song.artistDisplayName} - Genre: {song.genre}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      Submitted: {new Date(song.submittedAt.seconds * 1000).toLocaleDateString()}
                    </p>
                     <Badge variant="outline" className="mt-2 text-xs">Read-only</Badge>
                  </CardContent>
                  {/* No action buttons for neutral users */}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground mb-4 text-sm">No songs available for browsing at the moment. Check back soon!</p>
            </Card>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
