
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PartyPopper, Loader2, BarChart2 } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface ListeningParty {
    id: string;
    title: string;
    status: 'scheduled' | 'live' | 'finished' | 'cancelled';
    eventTimestamp: Timestamp;
}

export default function MyListeningPartiesPage() {
    const { currentUser, loading: authLoading } = useAuth();
    const { toast } = useToast();
    const [parties, setParties] = useState<ListeningParty[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (currentUser) {
          const fetchData = async () => {
            setIsLoading(true);
            try {
              const partiesCollectionRef = collection(db, "listeningParties");
              const q = query(
                partiesCollectionRef,
                where("artistId", "==", currentUser.uid),
                orderBy("eventTimestamp", "desc")
              );
              const querySnapshot = await getDocs(q);
              const fetchedParties = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
              })) as ListeningParty[];
              setParties(fetchedParties);
            } catch (error) {
              console.error("Error fetching parties:", error);
              toast({
                title: "Error",
                description: "Could not fetch your listening parties. Please try again later.",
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
    }, [currentUser, authLoading, toast]);
    
    const getStatusClassName = (status: string) => {
        const lowerStatus = status.toLowerCase();
        if (lowerStatus === 'live') return 'text-green-500';
        if (lowerStatus === 'finished') return 'text-muted-foreground';
        if (lowerStatus === 'scheduled') return 'text-accent';
        return 'text-foreground';
    }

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
                        <PartyPopper /> My Listening Parties
                    </h1>
                    <p className="text-muted-foreground text-base">Manage your live listening events.</p>
                </section>
                
                <div className="flex justify-end">
                    <Button asChild>
                        <Link href="/dashboard/artist/listening-party/create">Create New Party</Link>
                    </Button>
                </div>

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
                        <Button asChild>
                            <Link href="/dashboard/artist/listening-party/create">Host Your First Party</Link>
                        </Button>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
