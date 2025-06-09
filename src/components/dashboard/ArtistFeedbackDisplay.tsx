
'use client';

import type { SongFeedback } from './ListenerReviewForm'; // Re-using the type definition
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, ThumbsUp, ThumbsDown, MessageSquare, Sparkles, TrendingUp, CalendarDays, UserCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface ArtistFeedbackDisplayProps {
  feedbacks: SongFeedback[];
  isLoading: boolean;
}

const renderStars = (rating: number, maxStars = 5) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0; // This simple version doesn't show half stars, just implies non-integer
  const emptyStars = maxStars - Math.ceil(rating);
  
  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 text-primary fill-primary" />
      ))}
      {/* Basic handling for non-integer, can be improved for actual half star icons */}
      {halfStar && <Star key="partial" className="h-4 w-4 text-primary" />} 
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-muted-foreground/50" />
      ))}
       <span className="ml-1.5 text-xs text-muted-foreground">({rating.toFixed(1)}/5)</span>
    </div>
  );
};


export function ArtistFeedbackDisplay({ feedbacks, isLoading }: ArtistFeedbackDisplayProps) {
  if (isLoading) {
    return (
      <Card className="bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-xl flex items-center">
            <MessageSquare className="h-5 w-5 mr-2 text-accent" /> Listener Feedback
          </CardTitle>
          <CardDescription className="text-sm">Loading feedback entries...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2].map(i => (
                <div key={i} className="p-4 border border-border rounded-md animate-pulse">
                    <div className="h-4 bg-muted rounded w-1/4 mb-2"></div>
                    <div className="h-3 bg-muted rounded w-1/2 mb-3"></div>
                    <div className="h-3 bg-muted rounded w-full mb-1"></div>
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
            <MessageSquare className="h-5 w-5 mr-2 text-accent" /> Listener Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground text-sm text-center py-6">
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
          <MessageSquare className="h-5 w-5 mr-2 text-accent" /> Listener Feedback ({feedbacks.length})
        </CardTitle>
        <CardDescription className="text-sm">See what listeners had to say about your track.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {feedbacks.map((fb, index) => (
          <Card key={fb.id || index} className="bg-background/30 p-4 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                    <UserCircle className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm font-semibold text-foreground">
                        {fb.listenerDisplayName || 'Anonymous Listener'}
                    </span>
                </div>
                <Badge variant="outline" className="text-xs">
                    <CalendarDays className="h-3 w-3 mr-1.5" />
                    {fb.submittedAt ? new Date(fb.submittedAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                </Badge>
            </div>
            
            <Separator className="my-3 bg-border/50"/>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div>
                    <h4 className="text-xs font-semibold text-muted-foreground mb-1 flex items-center"><Star className="h-3.5 w-3.5 mr-1.5"/>Overall Rating:</h4>
                    {renderStars(fb.overallRating)}
                </div>
                <div>
                    <h4 className="text-xs font-semibold text-muted-foreground mb-1 flex items-center"><Sparkles className="h-3.5 w-3.5 mr-1.5"/>Production Quality:</h4>
                    {renderStars(fb.productionQualityRating)}
                </div>
                <div>
                    <h4 className="text-xs font-semibold text-muted-foreground mb-1 flex items-center"><TrendingUp className="h-3.5 w-3.5 mr-1.5"/>Commercial Potential:</h4>
                    {renderStars(fb.commercialPotentialRating)}
                </div>
            </div>

            <Separator className="my-3 bg-border/50"/>

            {fb.pros && (
              <div className="mb-3">
                <h4 className="text-xs font-semibold text-muted-foreground mb-1 flex items-center"><ThumbsUp className="h-3.5 w-3.5 mr-1.5 text-green-500"/>What they liked:</h4>
                <p className="text-foreground/90 text-xs bg-muted/20 p-2 rounded-md whitespace-pre-wrap">{fb.pros}</p>
              </div>
            )}
            {fb.cons && (
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground mb-1 flex items-center"><ThumbsDown className="h-3.5 w-3.5 mr-1.5 text-red-500"/>What could be improved:</h4>
                <p className="text-foreground/90 text-xs bg-muted/20 p-2 rounded-md whitespace-pre-wrap">{fb.cons}</p>
              </div>
            )}
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
