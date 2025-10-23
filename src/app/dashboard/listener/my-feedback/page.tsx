
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MessageSquare, Loader2, Star } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collectionGroup, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface Feedback {
  id: string;
  songTitle: string; 
  artistName: string; 
  submittedAt: Timestamp;
  overallRating: number;
  songId: string;
}

export default function MyFeedbackPage() {
  const { currentUser, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [feedbackHistory, setFeedbackHistory] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const fetchFeedbackHistory = async () => {
        setIsLoading(true);
        try {
          const feedbacksRef = collectionGroup(db, 'feedbacks');
          const q = query(
            feedbacksRef,
            where('listenerId', '==', currentUser.uid),
            orderBy('submittedAt', 'desc')
          );
          const querySnapshot = await getDocs(q);

          // In a real app, songTitle and artistName might need another lookup,
          // but we'll assume they are denormalized on the feedback doc for performance.
          // For now, we'll use placeholder data if not present.
          const fetchedHistory = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              songTitle: data.songTitle || 'Unknown Song', // This should be on the doc
              artistName: data.artistName || 'Unknown Artist', // This should be on the doc
              submittedAt: data.submittedAt,
              overallRating: data.overallRating,
              songId: data.songId,
            } as Feedback;
          });
          setFeedbackHistory(fetchedHistory);
        } catch (error) {
          console.error("Error fetching feedback history:", error);
          toast({
            title: "Error",
            description: "Could not fetch your feedback history.",
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      };
      fetchFeedbackHistory();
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
            <MessageSquare /> My Feedback History
          </h1>
          <p className="text-muted-foreground text-base">A log of all the reviews you've submitted.</p>
        </section>

        {feedbackHistory.length > 0 ? (
          <div className="space-y-4">
            {feedbackHistory.map((review) => (
              <Card key={review.id} className="bg-card p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{review.songTitle}</h3>
                    <p className="text-xs text-muted-foreground">by {review.artistName}</p>
                  </div>
                  <Badge variant="outline" className="text-xs flex items-center gap-1">
                    <Star className="h-3 w-3 text-primary"/> Rated: {review.overallRating}/5
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Reviewed on: {new Date(review.submittedAt.seconds * 1000).toLocaleDateString()}
                </p>
                 <Button asChild variant="link" size="sm" className="p-0 h-auto mt-2">
                    <Link href={`/dashboard/listener/review/${review.songId}`}>View Submission</Link>
                </Button>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-card p-8 text-center">
            <p className="text-muted-foreground mb-4 text-sm">Your review history is empty.</p>
            <Button asChild>
                <Link href="/dashboard/listener/review-queue">Review Your First Song</Link>
            </Button>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
