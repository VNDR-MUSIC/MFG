
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Loader2, PartyPopper, Calendar, Clock, User, Mail, AlertTriangle, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

interface PartyDetails {
    id: string;
    title: string;
    artistDisplayName: string;
    eventTimestamp: Timestamp;
    status: 'scheduled' | 'live' | 'finished' | 'cancelled';
    pricingModel: 'artist_pays_flat' | 'artist_pays_partial';
}

const pricingOptions = {
    artist_pays_partial: { guestFee: 1.99, requiresPayment: true },
    artist_pays_flat: { guestFee: 0, requiresPayment: false },
};

export default function PartyLobbyPage() {
    const params = useParams();
    const router = useRouter();
    const partyId = params.partyId as string;
    const { currentUser, loading: authLoading } = useAuth();
    const { toast } = useToast();
    
    const [party, setParty] = useState<PartyDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [guestName, setGuestName] = useState('');
    const [guestEmail, setGuestEmail] = useState('');
    
    useEffect(() => {
        if (!partyId) return;

        const fetchParty = async () => {
            setIsLoading(true);
            try {
                const docRef = doc(db, 'listeningParties', partyId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setParty({ id: docSnap.id, ...docSnap.data() } as PartyDetails);
                } else {
                    setError("This listening party could not be found.");
                }
            } catch (err) {
                console.error("Error fetching party details: ", err);
                setError("There was an issue loading the party details.");
            }
            setIsLoading(false);
        };
        fetchParty();
    }, [partyId]);

    useEffect(() => {
        if (currentUser) {
            setGuestName(currentUser.displayName || '');
            setGuestEmail(currentUser.email || '');
        }
    }, [currentUser]);

    const handleRegistration = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentUser || !party) {
            toast({ title: "Authentication Error", description: "You must be logged in to register.", variant: "destructive" });
            return;
        }

        setIsSubmitting(true);

        const pricingInfo = pricingOptions[party.pricingModel];
        if (pricingInfo.requiresPayment) {
            // Simulate payment processing
            toast({ title: "Processing Payment...", description: "Please wait while we process your payment." });
            await new Promise(resolve => setTimeout(resolve, 2000));
        }

        try {
            const registrationRef = doc(db, `listeningParties/${partyId}/registrations`, currentUser.uid);
            await setDoc(registrationRef, {
                name: guestName,
                email: guestEmail,
                userId: currentUser.uid,
                joinedAt: serverTimestamp(),
            });

            toast({ title: "Registration Complete!", description: "You're all set. Redirecting you to the party room..." });
            
            // Add a system message about the new user joining
            const messagesRef = collection(db, `listeningParties/${partyId}/messages`);
            await addDoc(messagesRef, {
                text: `${guestName} has joined the party!`,
                type: 'system',
                timestamp: serverTimestamp()
            });

            router.push(`/listening-party/${partyId}`);
        } catch (err) {
            console.error("Error saving registration: ", err);
            toast({ title: "Registration Failed", description: "Could not complete your registration. Please try again.", variant: "destructive" });
            setIsSubmitting(false);
        }
    };


    if (isLoading || authLoading) {
        return (
            <AppLayout><div className="flex justify-center items-center h-[60vh]"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div></AppLayout>
        );
    }
    
    if (error) {
        return (
            <AppLayout>
                <div className="text-center py-10">
                    <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
                    <h1 className="font-headline text-xl font-bold text-destructive mb-3">Error Loading Party</h1>
                    <p className="text-muted-foreground mb-6 text-sm">{error}</p>
                </div>
            </AppLayout>
        );
    }

    if (!party) return null;
    
    if (party.status === 'finished' || party.status === 'cancelled') {
        return (
             <AppLayout>
                <div className="text-center py-10">
                    <PartyPopper className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h1 className="font-headline text-xl font-bold text-primary mb-3">This Event is Over</h1>
                    <p className="text-muted-foreground mb-6 text-sm">This listening party has already concluded. Check the artist's page for future events.</p>
                </div>
            </AppLayout>
        )
    }

    const eventDate = new Date(party.eventTimestamp.seconds * 1000);

    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto space-y-8">
                <div className="text-center">
                    <p className="text-accent font-semibold">You're Invited!</p>
                    <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary">{party.title}</h1>
                    <p className="text-lg text-muted-foreground">An exclusive listening party hosted by {party.artistDisplayName}</p>
                    <div className="flex justify-center items-center gap-6 mt-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-2"><Calendar/> {eventDate.toLocaleDateString()}</span>
                        <span className="flex items-center gap-2"><Clock/> {eventDate.toLocaleTimeString()}</span>
                    </div>
                </div>

                 <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
                    <Image 
                        src="https://placehold.co/800x450.png"
                        alt="Listening party promo"
                        data-ai-hint="music event concert"
                        layout="fill"
                        objectFit="cover"
                        className="opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent"></div>
                </div>

                <Card>
                    <form onSubmit={handleRegistration}>
                        <CardHeader>
                            <CardTitle>Join the Party</CardTitle>
                            <CardDescription>Register below to get access to the event. Your email will be shared with the artist.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-1.5">
                                <Label htmlFor="guestName">Your Name</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input id="guestName" value={guestName} onChange={e => setGuestName(e.target.value)} required disabled={!currentUser || isSubmitting} className="pl-9"/>
                                </div>
                            </div>
                             <div className="space-y-1.5">
                                <Label htmlFor="guestEmail">Your Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input id="guestEmail" type="email" value={guestEmail} onChange={e => setGuestEmail(e.target.value)} required disabled={!currentUser || isSubmitting} className="pl-9"/>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex-col items-stretch gap-4">
                           {pricingOptions[party.pricingModel].requiresPayment && (
                             <div className="text-center p-4 border rounded-md bg-secondary/30">
                                <p className="font-semibold">This event requires a small entry fee.</p>
                                <p className="text-2xl font-bold text-primary">${pricingOptions[party.pricingModel].guestFee.toFixed(2)}</p>
                            </div>
                           )}
                           {!currentUser ? (
                               <Button asChild className="w-full"><Link href="/login">Login to Register</Link></Button>
                           ) : (
                             <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Processing...</>
                                 ) : (
                                    <>
                                    {pricingOptions[party.pricingModel].requiresPayment ? <CreditCard className="mr-2 h-4 w-4"/> : <PartyPopper className="mr-2 h-4 w-4"/>}
                                    {pricingOptions[party.pricingModel].requiresPayment ? 'Pay & Join Event' : 'Register & Join Event'}
                                    </>
                                 )}
                            </Button>
                           )}
                        </CardFooter>
                    </form>
                </Card>

            </div>
        </AppLayout>
    );
}

