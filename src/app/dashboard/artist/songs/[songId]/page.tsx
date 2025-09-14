
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { ArtistFeedbackDisplay } from '@/components/dashboard/ArtistFeedbackDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Loader2, AlertTriangle, Music, Tag, CalendarDays, MessageSquare, Sparkles, CheckCircle, Info, ThumbsUp, ThumbsDown, BarChart2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, orderBy, getDocs, Timestamp } from 'firebase/firestore';
import Link from 'next/link';
import type { SongFeedback } from '@/components/dashboard/ListenerReviewForm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { summarizeFocusGroupFeedback, SummarizeFocusGroupFeedbackOutput } from '@/ai/flows/summarize-focus-group-feedback';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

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
  
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [aiSummary, setAiSummary] = useState<SummarizeFocusGroupFeedbackOutput | null>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  useEffect(() => {
    if (!songId || authLoading) return;
    if (!currentUser) {
      setError("Please log in to view song details.");
      setIsLoading(false);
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
        
        if (songData.artistId !== currentUser.uid && userRole !== 'admin') {
          setError('You are not authorized to view this song.');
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
    
    fetchSongAndFeedback();
  }, [songId, currentUser, userRole, authLoading]);

  const handleGenerateSummary = async () => {
    if (!song || feedbacks.length === 0) return;
    
    setIsGeneratingSummary(true);
    setSummaryError(null);
    try {
      const feedbackText = feedbacks.map(fb => `
        Listener: ${fb.listenerDisplayName || 'Anonymous'}
        Overall Rating: ${fb.overallRating}/5
        Production Quality: ${fb.productionQualityRating}/5
        Commercial Potential: ${fb.commercialPotentialRating}/5
        Liked: ${fb.pros}
        Could Improve: ${fb.cons}
      `).join('\\n---\\n');

      const result = await summarizeFocusGroupFeedback({
        songTitle: song.songTitle,
        artistName: song.artistDisplayName,
        feedback: feedbackText,
      });
      setAiSummary(result);
    } catch (err) {
      console.error("Error generating AI summary:", err);
      setSummaryError("Failed to generate AI summary. The model may be unavailable. Please try again later.");
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const ratingsData = [
    { name: '1 Star', count: feedbacks.filter(f => Math.floor(f.overallRating) === 1).length },
    { name: '2 Stars', count: feedbacks.filter(f => Math.floor(f.overallRating) === 2).length },
    { name: '3 Stars', count: feedbacks.filter(f => Math.floor(f.overallRating) === 3).length },
    { name: '4 Stars', count: feedbacks.filter(f => Math.floor(f.overallRating) === 4).length },
    { name: '5 Stars', count: feedbacks.filter(f => Math.floor(f.overallRating) === 5).length },
  ];
  
  const isSummaryDisabled = isGeneratingSummary || feedbacks.length < 5 || (song?.tier !== 'premium-review' && song?.tier !== 'ar-special');
  
  const getDisabledTooltipMessage = () => {
    if (feedbacks.length < 5) {
      return "Requires at least 5 feedback entries to generate a meaningful summary.";
    }
    if (song?.tier !== 'premium-review' && song?.tier !== 'ar-special') {
      return "This feature is only available for 'Premium Review' or 'A&R Special' tiers.";
    }
    return "";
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
    <TooltipProvider>
    <AppLayout>
      <div className="space-y-8">
        <div>
            <Button asChild variant="outline" size="sm" className="mb-4">
                <Link href="/dashboard/artist">← Back to Artist Dashboard</Link>
            </Button>
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary">{song.songTitle}</h1>
            <p className="text-muted-foreground text-base">Feedback & Analytics Dashboard</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
                <Card className="bg-card shadow-xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl flex items-center gap-2"><BarChart2 className="text-accent"/>Feedback Analytics</CardTitle>
                        <CardDescription className="text-sm">A visual breakdown of listener ratings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {feedbacks.length > 0 ? (
                             <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={ratingsData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false}/>
                                    <RechartsTooltip
                                        cursor={{fill: 'hsl(var(--muted))'}}
                                        contentStyle={{
                                            backgroundColor: 'hsl(var(--background))',
                                            borderColor: 'hsl(var(--border))',
                                            borderRadius: 'var(--radius)',
                                        }}
                                    />
                                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Reviews" />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <p className="text-muted-foreground text-center text-sm py-10">No rating data available yet.</p>
                        )}
                    </CardContent>
                </Card>

                 <Card className="bg-card shadow-xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl flex items-center gap-2"><Sparkles className="text-accent"/>AI-Powered Analysis</CardTitle>
                        <CardDescription>Click to generate a summary of all feedback. Requires 'Premium Review' tier or higher and at least 5 feedback entries.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       {aiSummary ? (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="font-semibold text-lg text-primary">{aiSummary.finalVerdict}</h3>
                                     <div className="flex items-center gap-3 mt-2">
                                      <Tooltip>
                                          <TooltipTrigger className="w-full">
                                            <Progress value={aiSummary.sentimentScore * 10} className="w-full h-3" />
                                          </TooltipTrigger>
                                          <TooltipContent>
                                            <p className="text-sm">This score (out of 10) reflects the overall positive vs. negative sentiment detected in the feedback.</p>
                                          </TooltipContent>
                                      </Tooltip>
                                      <span className="font-bold text-lg">{aiSummary.sentimentScore.toFixed(1)}<span className="text-sm text-muted-foreground">/10</span></span>
                                  </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground mb-2">Overall Summary</h4>
                                    <p className="text-sm text-muted-foreground">{aiSummary.overallSummary}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><ThumbsUp className="text-green-500"/>Positive Themes</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {aiSummary.positiveThemes.map((theme, i) => <Badge key={i} variant="secondary" className="bg-green-500/10 text-green-300 border-green-500/30">{theme}</Badge>)}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><ThumbsDown className="text-amber-500"/>Constructive Themes</h4>
                                         <div className="flex flex-wrap gap-2">
                                            {aiSummary.constructiveThemes.map((theme, i) => <Badge key={i} variant="secondary" className="bg-amber-500/10 text-amber-300 border-amber-500/30">{theme}</Badge>)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                       ) : (
                           <Alert className={summaryError ? "border-destructive" : ""}>
                               <Info className="h-4 w-4" />
                               <AlertTitle>{summaryError ? 'Error' : 'Ready to Analyze'}</AlertTitle>
                               <AlertDescription>
                                   {summaryError ? summaryError : "Once you have at least 5 reviews, generate an AI summary to get key insights."}
                               </AlertDescription>
                           </Alert>
                       )}
                    </CardContent>
                    <CardFooter>
                         <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="w-full">
                                    <Button 
                                        onClick={handleGenerateSummary} 
                                        disabled={isSummaryDisabled}
                                        className="w-full"
                                    >
                                        {isGeneratingSummary ? (
                                            <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Generating...</>
                                        ) : (
                                            <><Sparkles className="mr-2 h-4 w-4"/> Generate AI Summary</>
                                        )}
                                    </Button>
                                </div>
                            </TooltipTrigger>
                            {isSummaryDisabled && !isGeneratingSummary && (
                                <TooltipContent>
                                    <p>{getDisabledTooltipMessage()}</p>
                                </TooltipContent>
                            )}
                        </Tooltip>
                    </CardFooter>
                 </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
                 <Card className="bg-card shadow-xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-lg flex items-center gap-2"><Music className="text-accent"/>Song Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2 text-sm">
                            <p className="flex justify-between"><strong>Genre:</strong> <Badge variant="outline">{song.genre}</Badge></p>
                            <p className="flex justify-between"><strong>Tier:</strong> <Badge variant="outline">{song.tier}</Badge></p>
                            <p className="flex justify-between"><strong>Submitted:</strong> <span className="text-muted-foreground">{new Date(song.submittedAt.seconds * 1000).toLocaleDateString()}</span></p>
                            <p className="flex justify-between"><strong>Status:</strong> <span className="text-muted-foreground">{song.status}</span></p>
                            <p className="flex justify-between"><strong>Feedback:</strong> <span className="text-muted-foreground">{song.feedbackCount} entries</span></p>
                        </div>
                        {song.songFileUrl && (
                            <div className="mt-4">
                                <h4 className="text-sm font-semibold mb-2">Listen to Song:</h4>
                                <audio controls src={song.songFileUrl} className="w-full">
                                    Your browser does not support the audio element.
                                </audio>
                            </div>
                        )}
                        {song.lyrics && (
                            <Accordion type="single" collapsible className="w-full">
                                <AccordionItem value="lyrics">
                                    <AccordionTrigger className="text-sm font-semibold">View Lyrics</AccordionTrigger>
                                    <AccordionContent>
                                        <pre className="whitespace-pre-wrap text-xs bg-muted/30 p-3 rounded-md font-sans">{song.lyrics}</pre>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>

        <ArtistFeedbackDisplay feedbacks={feedbacks} isLoading={isLoading} />
      </div>
    </AppLayout>
    </TooltipProvider>
  );
}
