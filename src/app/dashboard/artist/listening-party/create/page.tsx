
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
import { Loader2, PartyPopper, Calendar, Clock, Ticket, Users, Mic, Info, CreditCard, HelpCircle } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';


const pricingOptions = {
    artist_pays_partial: {
        artistFee: 99,
        guestFee: 1.99,
        description: "You pay a smaller upfront fee. Each guest pays a small entry fee to join.",
        label: "Split Fee"
    },
    artist_pays_flat: {
        artistFee: 199,
        guestFee: 0,
        description: "You cover the entire cost with a single flat fee, so your guests can attend for free.",
        label: "Artist Pays All"
    },
};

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
    const selectedPrice = pricingOptions[pricingModel].artistFee;

    const handleCreateParty = async (data: CreatePartyForm) => {
        if (!currentUser) {
            toast({ title: "Not Authenticated", description: "You must be logged in to create a party.", variant: "destructive" });
            return;
        }

        setIsLoading(true);
        
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 1500));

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
            
            toast({ title: "Payment Successful & Party Created!", description: "Your listening party has been scheduled." });
            router.push(`/listening-party/${partyRef.id}`);

        } catch (error: any) {
            console.error("Error creating listening party: ", error);
            toast({ title: "Creation Failed", description: error.message || "Could not create your party. Please try again.", variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    }
    
    return (
        <TooltipProvider>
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
                            Host an exclusive, paid online event for your fans to hear your new music.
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
                                <CardTitle className="text-xl">Select Pricing Model</CardTitle>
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
                                           {Object.entries(pricingOptions).map(([key, option]) => (
                                             <Label key={key} htmlFor={key} className={`rounded-lg border-2 p-4 cursor-pointer transition-all ${pricingModel === key ? 'border-primary bg-primary/5' : 'border-border'}`}>
                                                <div className="flex items-start gap-4">
                                                    <RadioGroupItem value={key} id={key} className="mt-1"/>
                                                    <div className="flex-1">
                                                        <p className="font-semibold">{option.label}</p>
                                                        <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
                                                        <p className="text-base font-bold mt-2">${option.artistFee} Artist Fee {option.guestFee > 0 && `+ $${option.guestFee}/guest`}</p>
                                                    </div>
                                                </div>
                                            </Label>
                                           ))}
                                        </RadioGroup>
                                    )}
                                />
                                <Alert className="mt-4">
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                             <Info className="h-4 w-4 text-accent cursor-help" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="max-w-xs text-sm">The platform fee covers hosting, streaming, support, and payment processing for your event.</p>
                                        </TooltipContent>
                                    </Tooltip>
                                    <AlertTitle>How It Works</AlertTitle>
                                    <AlertDescription className="text-xs">
                                        The artist fee is charged upon creation. For the "Split Fee" model, the platform retains 50% of each guest's entry fee.
                                    </AlertDescription>
                                </Alert>
                            </CardContent>
                             <CardFooter>
                                <Button type="submit" className="w-full text-base" disabled={isLoading}>
                                    {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Processing Payment...</> : <><CreditCard className="mr-2 h-4 w-4"/>Create Party & Pay ${selectedPrice}</>}
                                </Button>
                            </CardFooter>
                        </Card>
                    </form>

                </div>
            </AppLayout>
        </TooltipProvider>
    )
}
