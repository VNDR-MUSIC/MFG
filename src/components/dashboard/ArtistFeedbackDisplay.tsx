
'use client';

import type { SongFeedback } from './ListenerReviewForm'; // Re-using the type definition
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, ThumbsUp, ThumbsDown, MessageSquare, CalendarDays, UserCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface ArtistFeedbackDisplayProps {
  feedbacks: SongFeedback[];
  isLoading: boolean;
}

const renderStars = (rating: number, maxStars = 5) => {
  const fullStars = Math.floor(rating);
  const emptyStars = maxStars - fullStars;
  
  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 text-primary fill-primary" />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-muted-foreground/30" />
      ))}
       <span className="ml-2 text-xs font-bold text-foreground">{rating.toFixed(1)}</span>
    </div>
  );
};


export function ArtistFeedbackDisplay({ feedbacks, isLoading }: ArtistFeedbackDisplayProps) {
  if (isLoading) {
    return (
      <Card className="bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
            <MessageSquare className="h-5 w-5 mr-2 text-accent" /> Individual Listener Feedback
          </CardTitle>
          <CardDescription className="text-sm">Loading feedback entries...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2].map(i => (
                <div key={i} className="p-4 border border-border rounded-lg animate-pulse">
                    <div className="h-4 bg-muted rounded w-1/4 mb-3"></div>
                    <div className="h-3 bg-muted rounded w-1/2 mb-4"></div>
                    <div className="h-3 bg-muted rounded w-full mb-2"></div>
                    <div className="h-3 bg-muted rounded w-3/4"></div>
                </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (feedbacks.length === 0) {
    return (
       <Card className="bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
             <MessageSquare className="h-5 w-5 mr-2 text-accent" /> Individual Listener Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground text-sm text-center py-8">
            No feedback has been submitted for this song yet. Check back later!
            </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center">
          <MessageSquare className="h-5 w-5 mr-2 text-accent" /> Individual Listener Feedback ({feedbacks.length})
        </CardTitle>
        <CardDescription className="text-sm">See what each listener had to say about your track.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {feedbacks.map((fb, index) => (
          <div key={fb.id || index} className="bg-background/40 p-4 rounded-lg border border-border/50 shadow-md">
            <div className="flex flex-wrap justify-between items-center mb-3 gap-2">
                <div className="flex items-center gap-3">
                    <UserCircle className="h-6 w-6 text-muted-foreground" />
                    <span className="text-base font-semibold text-foreground">
                        {fb.listenerDisplayName || 'Anonymous Listener'}
                    </span>
                </div>
                <Badge variant="outline" className="text-xs">
                    <CalendarDays className="h-3 w-3 mr-1.5" />
                    {fb.submittedAt ? new Date(fb.submittedAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                </Badge>
            </div>
            
            <Separator className="my-3 bg-border/50"/>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4 text-sm mb-4">
                <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-muted-foreground">Overall Rating</h4>
                    {renderStars(fb.overallRating)}
                </div>
                <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-muted-foreground">Production Quality</h4>
                    {renderStars(fb.productionQualityRating)}
                </div>
                <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-muted-foreground">Commercial Potential</h4>
                    {renderStars(fb.commercialPotentialRating)}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fb.pros && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2"><ThumbsUp className="h-4 w-4 text-green-500"/>What they liked:</h4>
                    <div className="text-foreground/90 text-sm bg-muted/30 p-3 rounded-md whitespace-pre-wrap font-sans">{fb.pros}</div>
                  </div>
                )}
                {fb.cons && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2"><ThumbsDown className="h-4 w-4 text-amber-500"/>What could be improved:</h4>
                    <div className="text-foreground/90 text-sm bg-muted/30 p-3 rounded-md whitespace-pre-wrap font-sans">{fb.cons}</div>
                  </div>
                )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
