
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, PartyPopper, Calendar, Clock, Ticket, Users, Mic, Info } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


const createPartySchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters." }).max(100),
  description: z.string().max(500).optional(),
  eventDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Please select a valid date." }),
  eventTime: z.string(),
  pricingModel: z.enum(['artist_pays_flat', 'artist_pays_partial']),
});

type CreatePartyForm = z.infer<typeof createPartySchema>;

export default function CreateListeningPartyPage() {
    const router = useRouter();
    const { currentUser } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const { control, register, handleSubmit, formState: { errors }, watch } = useForm<CreatePartyForm>({
        resolver: zodResolver(createPartySchema),
        defaultValues: {
            title: '',
            description: '',
            pricingModel: 'artist_pays_partial'
        }
    });

    const pricingModel = watch('pricingModel');

    const handleCreateParty = async (data: CreatePartyForm) => {
        if (!currentUser) {
            toast({ title: "Not Authenticated", description: "You must be logged in to create a party.", variant: "destructive" });
            return;
        }

        setIsLoading(true);

        try {
            const eventTimestamp = new Date(`${data.eventDate}T${data.eventTime}`);

            const partyRef = await addDoc(collection(db, 'listeningParties'), {
                artistId: currentUser.uid,
                artistDisplayName: currentUser.displayName || 'Anonymous Artist',
                title: data.title,
                description: data.description,
                eventTimestamp: eventTimestamp,
                pricingModel: data.pricingModel,
                status: 'scheduled', // scheduled, live, finished, cancelled
                createdAt: serverTimestamp(),
            });
            
            toast({ title: "Party Created!", description: "Your listening party has been scheduled." });
            router.push(`/listening-party/${partyRef.id}`);

        } catch (error: any) {
            console.error("Error creating listening party: ", error);
            toast({ title: "Creation Failed", description: error.message || "Could not create your party. Please try again.", variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    }
    
    return (
        <AppLayout>
            <div className="max-w-3xl mx-auto space-y-8">
                 <Button asChild variant="outline" size="sm" className="mb-4">
                    <Link href="/dashboard/artist">← Back to Dashboard</Link>
                </Button>
                <section>
                    <h1 className="font-headline text-3xl font-bold text-primary mb-2 flex items-center gap-3">
                        <PartyPopper className="h-8 w-8 text-accent"/> Create a Listening Party
                    </h1>
                    <p className="text-muted-foreground text-base">
                        Host an exclusive online event for your fans to hear your new album.
                    </p>
                </section>
                
                <form onSubmit={handleSubmit(handleCreateParty)}>
                    <Card className="bg-card/80">
                        <CardHeader>
                            <CardTitle className="text-xl">Event Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-1.5">
                                <Label htmlFor="title">Party Title</Label>
                                <Input id="title" {...register('title')} placeholder="e.g., My New Album Release Party" disabled={isLoading} />
                                {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="description">Description (Optional)</Label>
                                <Textarea id="description" {...register('description')} placeholder="Tell your fans what to expect..." rows={4} disabled={isLoading} />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <Label htmlFor="eventDate">Date</Label>
                                    <Input id="eventDate" type="date" {...register('eventDate')} disabled={isLoading} min={new Date().toISOString().split("T")[0]}/>
                                    {errors.eventDate && <p className="text-xs text-destructive">{errors.eventDate.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="eventTime">Time</Label>
                                    <Input id="eventTime" type="time" {...register('eventTime')} disabled={isLoading} />
                                     {errors.eventTime && <p className="text-xs text-destructive">{errors.eventTime.message}</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-card/80 mt-6">
                        <CardHeader>
                            <CardTitle className="text-xl">Pricing Model</CardTitle>
                            <CardDescription>Choose how to cover the platform fee for this event.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Controller
                                name="pricingModel"
                                control={control}
                                render={({ field }) => (
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="grid md:grid-cols-2 gap-4"
                                        disabled={isLoading}
                                    >
                                        <Label htmlFor="artist_pays_partial" className={`rounded-lg border-2 p-4 cursor-pointer transition-all ${pricingModel === 'artist_pays_partial' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                                            <div className="flex items-start gap-4">
                                                <RadioGroupItem value="artist_pays_partial" id="artist_pays_partial" className="mt-1"/>
                                                <div className="flex-1">
                                                    <p className="font-semibold">Split Fee</p>
                                                    <p className="text-sm text-muted-foreground mt-1">You pay a smaller upfront fee. Each guest pays a small entry fee.</p>
                                                    <p className="text-base font-bold mt-2">$99 Artist Fee + $1.99/guest</p>
                                                </div>
                                            </div>
                                        </Label>
                                         <Label htmlFor="artist_pays_flat" className={`rounded-lg border-2 p-4 cursor-pointer transition-all ${pricingModel === 'artist_pays_flat' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                                             <div className="flex items-start gap-4">
                                                <RadioGroupItem value="artist_pays_flat" id="artist_pays_flat" className="mt-1"/>
                                                <div className="flex-1">
                                                    <p className="font-semibold">Artist Pays All</p>
                                                    <p className="text-sm text-muted-foreground mt-1">You pay a single flat fee. Your guests get free entry.</p>
                                                    <p className="text-base font-bold mt-2">$199 Artist Fee</p>
                                                </div>
                                            </div>
                                        </Label>
                                    </RadioGroup>
                                )}
                            />
                            <Alert className="mt-4">
                                <Info className="h-4 w-4 text-accent" />
                                <AlertTitle>Platform Fee</AlertTitle>
                                <AlertDescription className="text-xs">
                                    For the "Split Fee" model, the platform retains 50% of each guest's entry fee. All artist fees are processed upon party creation.
                                </AlertDescription>
                            </Alert>
                        </CardContent>
                         <CardFooter>
                            <Button type="submit" className="w-full text-base" disabled={isLoading}>
                                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Scheduling Party...</> : "Create Party & Proceed to Payment"}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>

            </div>
        </AppLayout>
    )
}
