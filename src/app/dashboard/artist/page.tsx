
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { SongUploadForm } from "@/components/dashboard/SongUploadForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ListMusic, MessageSquare, DollarSign, UserCircle, Loader2 } from "lucide-react";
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

export default function ArtistDashboardPage() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoadingSongs, setIsLoadingSongs] = useState(true);
  const [userName, setUserName] = useState('Your Name');

  useEffect(() => {
    if (currentUser) {
      setUserName(currentUser.displayName || currentUser.email || 'Your Name');
      const fetchSongs = async () => {
        setIsLoadingSongs(true);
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
          setIsLoadingSongs(false);
        }
      };
      fetchSongs();
    } else {
      setIsLoadingSongs(false);
       // Optionally redirect or show a message if no user is logged in
    }
  }, [currentUser, toast]);

  const getFeedbackSummary = (song: Song) => {
    // This is a placeholder. In a real app, you'd fetch actual feedback counts or summaries.
    if (song.status === "Feedback Received" && song.feedbackCount > 0) {
        return `${song.feedbackCount} comments`;
    }
    if (song.status === "Under Review") {
        return "Awaiting feedback";
    }
    return "No feedback yet";
  };

  const getStatusClassName = (status: string) => {
    switch (status.toLowerCase()) {
      case 'feedback received':
        return 'text-primary'; // Magenta
      case 'submitted':
        return 'text-accent'; // Violet
      case 'under review':
        return 'text-foreground'; // Default text color, more prominent than muted
      default:
        return 'text-muted-foreground';
    }
  }


  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-4xl font-bold text-primary mb-2">Artist Dashboard</h1>
          <p className="text-muted-foreground text-lg">Manage your song submissions and view feedback.</p>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
                    <ListMusic className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{isLoadingSongs ? <Loader2 className="h-6 w-6 animate-spin" /> : songs.length}</div>
                    <p className="text-xs text-muted-foreground">songs submitted</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Feedback Received</CardTitle>
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {/* This needs actual data aggregation */}
                    <div className="text-2xl font-bold">{songs.reduce((acc, song) => acc + (song.feedbackCount || 0), 0)}</div>
                    <p className="text-xs text-muted-foreground">total comments across all songs</p>
                </CardContent>
            </Card>
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Credits / Balance</CardTitle>
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {/* Placeholder - needs integration with a credit system */}
                    <div className="text-2xl font-bold">$25.00</div>
                    <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/pricing">Add Credits</Link></Button>
                </CardContent>
            </Card>
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Profile</CardTitle>
                    <UserCircle className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold truncate" title={userName}>{userName}</div>
                     <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/dashboard/artist/profile">Edit Profile</Link></Button>
                </CardContent>
            </Card>
        </div>

        <section>
          <SongUploadForm />
        </section>

        <section>
          <h2 className="font-headline text-3xl font-semibold mb-6">Your Submitted Songs</h2>
          {isLoadingSongs ? (
            <div className="flex justify-center items-center h-40">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : songs.length > 0 ? (
            <div className="space-y-4">
              {songs.map((song) => (
                <Card key={song.id} className="bg-card flex flex-col md:flex-row justify-between items-start md:items-center p-4 gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{song.songTitle}</h3>
                     <p className="text-sm text-muted-foreground">Genre: {song.genre}</p>
                    <p className="text-sm text-muted-foreground">Status: <span className={`font-medium ${getStatusClassName(song.status)}`}>{song.status}</span></p>
                    <p className="text-sm text-muted-foreground">Feedback: {getFeedbackSummary(song)}</p>
                    <p className="text-xs text-muted-foreground">Submitted: {new Date(song.submittedAt.seconds * 1000).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2 mt-2 md:mt-0 self-start md:self-center">
                    <Button variant="outline" size="sm" disabled>View Details</Button>
                    {song.status === "Feedback Received" && <Button size="sm" disabled>View Feedback</Button>}
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground mb-4">You haven&apos;t submitted any songs yet.</p>
              <Button onClick={() => document.getElementById('songTitle')?.focus()}>Submit Your First Song</Button>
            </Card>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
