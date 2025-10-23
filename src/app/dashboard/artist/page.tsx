
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { SongUploadForm } from "@/components/dashboard/SongUploadForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ListMusic, MessageSquare, UserCircle, Loader2, AlertTriangle, CreditCard, EyeIcon, PartyPopper, BarChart2 } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import Image from "next/image";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { WelcomeTour } from '@/components/dashboard/WelcomeTour';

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

interface ListeningParty {
    id: string;
    title: string;
    status: 'scheduled' | 'live' | 'finished' | 'cancelled';
    eventTimestamp: Timestamp;
}

export default function ArtistDashboardPage() {
  const { currentUser, userRole, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [songs, setSongs] = useState<Song[]>([]);
  const [parties, setParties] = useState<ListeningParty[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userName, setUserName] = useState('Your Name');

  useEffect(() => {
    if (currentUser && userRole === 'artist') {
      setUserName(currentUser.displayName || currentUser.email || 'Your Name');
      const fetchData = async () => {
        setIsLoading(true);
        try {
          // Fetch Songs
          const songsCollectionRef = collection(db, "songs");
          const songsQuery = query(
            songsCollectionRef,
            where("artistId", "==", currentUser.uid),
            orderBy("submittedAt", "desc")
          );
          const songsSnapshot = await getDocs(songsQuery);
          const fetchedSongs = songsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          })) as Song[];
          setSongs(fetchedSongs);

          // Fetch Listening Parties
          const partiesCollectionRef = collection(db, "listeningParties");
           const partiesQuery = query(
            partiesCollectionRef,
            where("artistId", "==", currentUser.uid),
            orderBy("createdAt", "desc")
          );
          const partiesSnapshot = await getDocs(partiesQuery);
          const fetchedParties = partiesSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          })) as ListeningParty[];
          setParties(fetchedParties);

        } catch (error) {
          console.error("Error fetching dashboard data:", error);
          toast({
            title: "Error",
            description: "Could not fetch your data. Please try again later.",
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
  }, [currentUser, userRole, authLoading, toast]);


  const getFeedbackSummary = (song: Song) => {
    if (song.feedbackCount > 0) {
        return `${song.feedbackCount} comment${song.feedbackCount === 1 ? '' : 's'}`;
    }
    if (song.status.toLowerCase().includes("submitted") || song.status.toLowerCase().includes("review")) {
        return "Awaiting feedback";
    }
    return "No feedback yet";
  };

  const getStatusClassName = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes('feedback') && !lowerStatus.includes('awaiting')) return 'text-primary';
    if (lowerStatus === 'live') return 'text-green-500';
    if (lowerStatus === 'finished') return 'text-muted-foreground';
    if (lowerStatus === 'scheduled') return 'text-accent';
    return 'text-foreground';
  }

  if (authLoading || isLoading) {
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
        <WelcomeTour
            userRole="artist"
            title="Welcome to Your Artist Dashboard"
            description="This is your command center for transforming your music. Submit songs for feedback, manage listening parties, and analyze results—all in one place."
            knowledgeBaseLink="/help/category/for-artists"
        />

        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Artist Dashboard</h1>
          <p className="text-muted-foreground text-base">Manage your song submissions and view feedback.</p>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Account</CardTitle>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <UserCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>This is your artist display name. Click below to edit your profile.</p>
                        </TooltipContent>
                    </Tooltip>
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold truncate" title={userName}>{userName}</div>
                     <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/dashboard/artist/profile">Edit Profile</Link></Button>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Total Submissions</CardTitle>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <ListMusic className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>The total number of songs you have submitted for feedback.</p>
                        </TooltipContent>
                    </Tooltip>
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold">{songs.length}</div>
                    <p className="text-xs text-muted-foreground">songs submitted for feedback</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Listening Parties</CardTitle>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <PartyPopper className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>The total number of live listening events you have created.</p>
                        </TooltipContent>
                    </Tooltip>
                </CardHeader>
                <CardContent>
                     <div className="text-xl font-bold">{parties.length}</div>
                     <Button variant="link" asChild className="p-0 h-auto text-xs text-primary">
                      <Link href="/dashboard/artist/listening-party/create">
                        Create New Listening Party
                      </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Feedback Received</CardTitle>
                     <Tooltip>
                        <TooltipTrigger asChild>
                            <MessageSquare className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>The total number of individual feedback comments received across all your songs.</p>
                        </TooltipContent>
                    </Tooltip>
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold">{songs.reduce((acc, song) => acc + (song.feedbackCount || 0), 0)}</div>
                    <p className="text-xs text-muted-foreground">total comments across all songs</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
            <section>
                <SongUploadForm />
            </section>
            
            <section>
                <h2 className="font-headline text-2xl font-semibold mb-6">Your Listening Parties</h2>
                 {parties.length > 0 ? (
                    <div className="space-y-4">
                        {parties.map((party) => (
                            <Card key={party.id} className="bg-card flex flex-col md:flex-row justify-between items-start md:items-center p-4 gap-4">
                                <div className="flex-grow">
                                    <h3 className="text-lg font-semibold text-foreground">{party.title}</h3>
                                    <p className="text-xs text-muted-foreground">Status: <span className={`font-medium capitalize ${getStatusClassName(party.status)}`}>{party.status}</span></p>
                                    <p className="text-xs text-muted-foreground">Date: {new Date(party.eventTimestamp.seconds * 1000).toLocaleString()}</p>
                                </div>
                                <div className="flex gap-2 mt-2 md:mt-0 self-start md:self-center">
                                    {party.status !== 'finished' ? (
                                        <Button asChild variant="default" size="sm">
                                            <Link href={`/listening-party/${party.id}`}>
                                                <PartyPopper className="mr-2 h-4 w-4" /> Go to Party Room
                                            </Link>
                                        </Button>
                                    ) : (
                                         <Button asChild variant="outline" size="sm">
                                            <Link href={`/dashboard/artist/listening-party/analytics?partyId=${party.id}`}>
                                                <BarChart2 className="mr-2 h-4 w-4" /> View Analytics
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                     <Card className="bg-card p-8 text-center">
                      <p className="text-muted-foreground mb-4 text-sm">You haven't created any listening parties yet.</p>
                      <Button asChild><Link href="/dashboard/artist/listening-party/create">Host Your First Party</Link></Button>
                    </Card>
                )}
            </section>
        </div>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-6">Your Submitted Songs</h2>
          {songs.length > 0 ? (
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
