
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { SongUploadForm } from "@/components/dashboard/SongUploadForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ListMusic, MessageSquare, UserCircle, Loader2, AlertTriangle, CreditCard, EyeIcon, PartyPopper } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import Image from "next/image";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const VSD_LOGO_URL = "https://indiemedia.llc/vsdlogo.jpg";
const VSD_PURCHASE_URL = "https://vsd.network";

interface Song {
  id: string;
  songTitle: string;
  status: string;
  feedbackCount: number;
  genre: string;
  submittedAt: Timestamp;
}

export default function ArtistDashboardPage() {
  const { currentUser, userRole, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoadingSongs, setIsLoadingSongs] = useState(true);
  const [userName, setUserName] = useState('Your Name');

  useEffect(() => {
    if (currentUser && userRole === 'artist') {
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
    } else if (!authLoading && userRole !== 'artist') {
      setIsLoadingSongs(false);
    } else if (!currentUser && !authLoading) {
        setIsLoadingSongs(false);
    }
  }, [currentUser, userRole, authLoading, toast]);

  const getFeedbackSummary = (song: Song) => {
    if (song.feedbackCount > 0) {
        return `${song.feedbackCount} comment${song.feedbackCount === 1 ? '' : 's'}`;
    }
    if (song.status === "Under Review" || song.status === "submitted") {
        return "Awaiting feedback";
    }
    return "No feedback yet";
  };

  const getStatusClassName = (status: string) => {
    if (status.toLowerCase().includes('feedback') && !status.toLowerCase().includes('awaiting')) {
        return 'text-primary';
    }
    switch (status.toLowerCase()) {
      case 'submitted':
        return 'text-accent'; 
      case 'under review':
        return 'text-foreground'; 
      default:
        return 'text-muted-foreground';
    }
  }

  if (authLoading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!currentUser) {
     return (
        <AppLayout>
            <div className="text-center py-10">
                <h1 className="font-headline text-2xl font-bold text-primary mb-4">Access Denied</h1>
                <p className="text-muted-foreground mb-6 text-sm">Please log in to view the artist dashboard.</p>
                <Button asChild><Link href="/login">Login</Link></Button>
            </div>
        </AppLayout>
     )
  }

  if (userRole !== 'artist') {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center text-center py-10">
          <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
          <h1 className="font-headline text-2xl font-bold text-destructive mb-2">Artist Access Only</h1>
          <p className="text-muted-foreground mb-6 max-w-md text-sm">
            This dashboard is for artists. To submit songs and view feedback, please ensure you have an artist account or upgrade your role.
          </p>
          <div className="space-x-4">
            <Button asChild variant="outline">
              <Link href="/dashboard/neutral">Back to Main Dashboard</Link>
            </Button>
            <Button asChild>
              <Link href="/pricing">Become an Artist</Link>
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <TooltipProvider>
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Artist Dashboard</h1>
          <p className="text-muted-foreground text-base">Manage your song submissions and view feedback.</p>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Total Submissions</CardTitle>
                    <ListMusic className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold">{isLoadingSongs ? <Loader2 className="h-5 w-5 animate-spin" /> : songs.length}</div>
                    <p className="text-xs text-muted-foreground">songs submitted for feedback</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Feedback Received</CardTitle>
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold">{songs.reduce((acc, song) => acc + (song.feedbackCount || 0), 0)}</div>
                    <p className="text-xs text-muted-foreground">total comments across all songs</p>
                </CardContent>
            </Card>
            <Card className="bg-card col-span-1 md:col-span-2 lg:col-span-1">
                 <Tooltip>
                    <TooltipTrigger className="w-full text-left">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-xs font-medium">Paid Listening Parties</CardTitle>
                            <PartyPopper className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold">Host a Live Event</div>
                            <Button variant="link" asChild className="p-0 h-auto text-xs text-primary">
                              <Link href="/dashboard/artist/listening-party/create">
                                Create New Listening Party
                              </Link>
                            </Button>
                        </CardContent>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p className="text-sm">Host a paid, live event for your fans to hear new music and give real-time feedback.</p>
                    </TooltipContent>
                </Tooltip>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Account</CardTitle>
                    <UserCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold truncate" title={userName}>{userName}</div>
                     <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/dashboard/artist/profile">Edit Profile</Link></Button>
                </CardContent>
            </Card>
        </div>

        <section>
          <SongUploadForm />
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-6">Your Submitted Songs</h2>
          {isLoadingSongs ? (
            <div className="flex justify-center items-center h-40">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : songs.length > 0 ? (
            <div className="space-y-4">
              {songs.map((song) => (
                <Card key={song.id} className="bg-card flex flex-col md:flex-row justify-between items-start md:items-center p-4 gap-4">
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-foreground">{song.songTitle}</h3>
                     <p className="text-xs text-muted-foreground">Genre: {song.genre}</p>
                    <p className="text-xs text-muted-foreground">Status: <span className={`font-medium ${getStatusClassName(song.status)}`}>{song.status}</span></p>
                    <p className="text-xs text-muted-foreground">Feedback: {getFeedbackSummary(song)}</p>
                    <p className="text-xs text-muted-foreground">Submitted: {new Date(song.submittedAt.seconds * 1000).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2 mt-2 md:mt-0 self-start md:self-center">
                    <Button asChild variant="outline" size="sm">
                        <Link href={`/dashboard/artist/songs/${song.id}`}>
                            <EyeIcon className="mr-2 h-4 w-4" /> View Details & Feedback
                        </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground mb-4 text-sm">You haven&apos;t submitted any songs yet.</p>
              <Button onClick={() => document.getElementById('songTitle')?.focus()}>Submit Your First Song</Button>
            </Card>
          )}
        </section>
      </div>
    </AppLayout>
    </TooltipProvider>
  );
}
