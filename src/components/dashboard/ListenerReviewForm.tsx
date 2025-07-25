
'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Star, Loader2, Send } from 'lucide-react';
import type { Timestamp } from 'firebase/firestore';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"


const feedbackSchema = z.object({
  overallRating: z.number().min(1).max(5),
  productionQualityRating: z.number().min(1).max(5),
  commercialPotentialRating: z.number().min(1).max(5),
  pros: z.string().min(10, { message: "Please provide a bit more detail on what you liked (min 10 characters)." }).max(1000),
  cons: z.string().min(10, { message: "Please provide a bit more detail on potential improvements (min 10 characters)." }).max(1000),
});

export type SongFeedbackData = z.infer<typeof feedbackSchema>;

// This is the structure of the data as it will be in Firestore
export interface SongFeedback extends SongFeedbackData {
  id?: string; // Optional: will be present when fetched
  songId: string;
  listenerId: string;
  listenerDisplayName: string;
  submittedAt: Timestamp;
}

interface ListenerReviewFormProps {
  onSubmit: (data: SongFeedbackData) => Promise<void>;
  isLoading: boolean;
}

const RatingInput = ({ control, name, label }: { control: any, name: keyof SongFeedbackData, label: string }) => (
    <div className="space-y-2">
        <Label htmlFor={name} className="flex items-center">
            {label}
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <span className="ml-2 text-sm font-bold text-primary">({field.value}/5)</span>
                )}
            />
        </Label>
        <Controller
            name={name}
            control={control}
            defaultValue={3} // Default to a middle rating
            render={({ field }) => (
                <RadioGroup
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    defaultValue={String(field.value)}
                    className="flex space-x-2 items-center"
                    id={name}
                >
                    {[1, 2, 3, 4, 5].map((value) => (
                    <div key={`${name}-${value}`} className="flex flex-col items-center space-y-1">
                        <RadioGroupItem value={String(value)} id={`${name}-${value}`} />
                        <Label htmlFor={`${name}-${value}`} className="text-xs">{value}</Label>
                    </div>
                    ))}
                </RadioGroup>
            )}
        />
    </div>
);


export function ListenerReviewForm({ onSubmit, isLoading }: ListenerReviewFormProps) {
  const { control, register, handleSubmit, formState: { errors } } = useForm<SongFeedbackData>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
        overallRating: 3,
        productionQualityRating: 3,
        commercialPotentialRating: 3,
        pros: '',
        cons: '',
    }
  });

  const handleFormSubmit = (data: SongFeedbackData) => {
    onSubmit(data);
  };

  return (
    <Card className="bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Submit Your Feedback</CardTitle>
        <CardDescription className="text-sm">
          Provide your honest and constructive thoughts on the song. All fields are required. Ratings are 1 (Low) to 5 (High).
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <CardContent className="space-y-6">
          <RatingInput control={control} name="overallRating" label="Overall Rating" />
          {errors.overallRating && <p className="text-xs text-destructive mt-1">{errors.overallRating.message}</p>}

          <RatingInput control={control} name="productionQualityRating" label="Production Quality Rating" />
          {errors.productionQualityRating && <p className="text-xs text-destructive mt-1">{errors.productionQualityRating.message}</p>}

          <RatingInput control={control} name="commercialPotentialRating" label="Commercial Potential Rating" />
          {errors.commercialPotentialRating && <p className="text-xs text-destructive mt-1">{errors.commercialPotentialRating.message}</p>}
          
          <div className="space-y-1.5">
            <Label htmlFor="pros">What did you like about the song?</Label>
            <Textarea
              id="pros"
              {...register('pros')}
              placeholder="e.g., The melody was catchy, lyrics were relatable, unique sound..."
              rows={4}
              disabled={isLoading}
              className={errors.pros ? 'border-destructive' : ''}
            />
            {errors.pros && <p className="text-xs text-destructive mt-1">{errors.pros.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cons">What could be improved or what didn't you like?</Label>
            <Textarea
              id="cons"
              {...register('cons')}
              placeholder="e.g., The vocals could be clearer, the song felt a bit repetitive, arrangement ideas..."
              rows={4}
              disabled={isLoading}
              className={errors.cons ? 'border-destructive' : ''}
            />
            {errors.cons && <p className="text-xs text-destructive mt-1">{errors.cons.message}</p>}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full text-base py-3" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Submitting Feedback...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Submit Feedback
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
