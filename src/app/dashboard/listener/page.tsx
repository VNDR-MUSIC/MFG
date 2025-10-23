
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MailCheck, History, Music, UserCircle, Settings, Loader2, AlertTriangle, PlayCircle } from "lucide-react";
import Link from "next/link";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, getDocs, orderBy, Timestamp, where, collectionGroup } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { WelcomeTour } from '@/components/dashboard/WelcomeTour';

interface SongInvite {
  id: string;
  songTitle: string;
  artistName: string; // This should ideally be artistDisplayName from the song document
  genre: string;
  submittedAt: Timestamp;
  status: string;
}

const reviewHistoryStatic = [
  { id: "3", songTitle: "Rock Anthem X", artistName: "Stadium Kings", dateReviewed: "2024-07-20", yourRating: 4 },
  { id: "4", songTitle: "Smooth Jazz Night", artistName: "The Night Owls", dateReviewed: "2024-07-15", yourRating: 5 },
];

export default function ListenerDashboardPage() {
  const { currentUser, userRole, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [songInvites, setSongInvites] = useState<SongInvite[]>([]);
  const [isLoadingInvites, setIsLoadingInvites] = useState(true);
  const [userName, setUserName] = useState('Listener Name'); 

  useEffect(() => {
    if (currentUser && userRole === 'listener') {
      setUserName(currentUser.displayName || currentUser.email || 'Listener Name');
      
      const fetchSongInvites = async () => {
        setIsLoadingInvites(true);
        try {
          // 1. Get IDs of songs already reviewed by the user
          const feedbacksRef = collectionGroup(db, 'feedbacks');
          const userFeedbacksQuery = query(feedbacksRef, where('listenerId', '==', currentUser.uid));
          const userFeedbacksSnapshot = await getDocs(userFeedbacksQuery);
          const reviewedSongIds = userFeedbacksSnapshot.docs.map(doc => doc.data().songId);

          // 2. Get all songs available for review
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

          // 3. Filter out songs that have been reviewed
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
          setIsLoadingInvites(false);
        }
      };
      fetchSongInvites();
    } else if (!authLoading && userRole !== 'listener') {
        setIsLoadingInvites(false);
    } else if (!currentUser && !authLoading) {
        setIsLoadingInvites(false);
    }
  }, [currentUser, userRole, authLoading, toast]);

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
                <p className="text-muted-foreground mb-6 text-sm">Please log in to view the listener dashboard.</p>
                <Button asChild><Link href="/login">Login</Link></Button>
            </div>
        </AppLayout>
     )
  }
  
  if (userRole !== 'listener') {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center text-center py-10">
          <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
          <h1 className="font-headline text-2xl font-bold text-destructive mb-2">Listener Access Only</h1>
          <p className="text-muted-foreground mb-6 max-w-md text-sm">
            This dashboard is for listeners. To review songs, please ensure you have a listener account or update your role.
          </p>
          <div className="space-x-4">
            <Button asChild variant="outline">
              <Link href="/dashboard/neutral">Back to Main Dashboard</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/listener/preferences">Update Preferences</Link>
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <WelcomeTour
          userRole="listener"
          title="Welcome to the Listener Dashboard"
          description="Your opinion has power. Discover new music, provide valuable feedback, and help shape the next generation of hits—all while earning rewards."
          knowledgeBaseLink="/help/category/for-listeners"
        />

        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Listener Dashboard</h1>
          <p className="text-muted-foreground text-base">Review new music and track your feedback history.</p>
        </section>

         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Pending Invites</CardTitle>
                    <MailCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold">{isLoadingInvites ? <Loader2 className="h-5 w-5 animate-spin"/> : songInvites.length}</div>
                    <p className="text-xs text-muted-foreground">songs awaiting your feedback</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Songs Reviewed</CardTitle>
                    <History className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold">{reviewHistoryStatic.length}</div>
                    <p className="text-xs text-muted-foreground">total songs reviewed (static)</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Preferred Genres</CardTitle>
                    <Music className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Electronic</Badge>
                        <Badge variant="secondary">Rock</Badge>
                        <Badge variant="secondary">Indie</Badge>
                    </div>
                     <Button variant="link" asChild className="p-0 h-auto text-xs text-primary mt-1"><Link href="/dashboard/listener/preferences">Edit Preferences</Link></Button>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium">Listener Profile</CardTitle>
                    <UserCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-xl font-bold truncate" title={userName}>{userName}</div>
                    <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/dashboard/listener/profile">View Profile</Link></Button>
                </CardContent>
            </Card>
        </div>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-6 flex items-center">
            <MailCheck className="h-6 w-6 mr-3 text-accent" /> Review Invites
          </h2>
          {isLoadingInvites ? (
             <div className="flex justify-center items-center h-40">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : songInvites.length > 0 ? (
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
              <p className="text-muted-foreground mb-4 text-sm">No pending review invites at the moment. Check back soon!</p>
            </Card>
          )}
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold mb-6 flex items-center">
            <History className="h-6 w-6 mr-3 text-accent" /> Review History (Static Data)
          </h2>
          {reviewHistoryStatic.length > 0 ? (
            <div className="space-y-4">
              {reviewHistoryStatic.map((review) => (
                <Card key={review.id} className="bg-card p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{review.songTitle}</h3>
                      <p className="text-xs text-muted-foreground">by {review.artistName}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">Rated: {review.yourRating}/5</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Reviewed on: {review.dateReviewed}</p>
                </Card>
              ))}
            </div>
          ) : (
             <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground text-sm">Your review history is empty. Start reviewing songs to see them here.</p>
            </Card>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
