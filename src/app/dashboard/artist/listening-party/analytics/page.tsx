
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, getDocs, query, orderBy, Timestamp } from 'firebase/firestore';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Loader2, AlertTriangle, Users, MessageSquare, Crown } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PartyDetails {
    id: string;
    title: string;
    artistId: string;
    eventTimestamp: Timestamp;
    status: string;
}

interface Attendee {
    id: string;
    name: string;
    email: string;
    joinedAt: Timestamp;
}

interface ChatMessage {
    id: string;
    userId: string;
    userName: string;
    text: string;
    timestamp: Timestamp;
}


export default function ListeningPartyAnalyticsPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const partyId = searchParams.get('partyId');
    const { currentUser, userRole, loading: authLoading } = useAuth();
    
    const [party, setParty] = useState<PartyDetails | null>(null);
    const [attendees, setAttendees] = useState<Attendee[]>([]);
    const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!partyId || authLoading) return;
        if (!currentUser) {
            setError("You must be logged in to view this page.");
            setIsLoading(false);
            return;
        }

        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const partyDocRef = doc(db, 'listeningParties', partyId);
                const partySnap = await getDoc(partyDocRef);
                if (!partySnap.exists()) {
                    setError("Listening party not found.");
                    return;
                }
                
                const partyData = { id: partySnap.id, ...partySnap.data() } as PartyDetails;
                if (partyData.artistId !== currentUser.uid && userRole !== 'admin') {
                    setError("You are not authorized to view these analytics.");
                    return;
                }
                setParty(partyData);

                // Fetch attendees
                const attendeesQuery = query(collection(db, `listeningParties/${partyId}/registrations`), orderBy("joinedAt", "asc"));
                const attendeesSnapshot = await getDocs(attendeesQuery);
                const fetchedAttendees = attendeesSnapshot.docs.map(d => ({id: d.id, ...d.data()})) as Attendee[];
                setAttendees(fetchedAttendees);

                // Fetch chat log
                const chatQuery = query(collection(db, `listeningParties/${partyId}/messages`), orderBy("timestamp", "asc"));
                const chatSnapshot = await getDocs(chatQuery);
                const fetchedChat = chatSnapshot.docs.map(d => ({id: d.id, ...d.data()})) as ChatMessage[];
                setChatLog(fetchedChat);

            } catch (err: any) {
                console.error("Error fetching analytics:", err);
                setError("Failed to load party analytics.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [partyId, currentUser, userRole, authLoading]);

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
                    <h1 className="font-headline text-xl font-bold text-destructive mb-3">Error</h1>
                    <p className="text-muted-foreground mb-6 text-sm">{error}</p>
                    <Button asChild variant="outline"><Link href="/dashboard/artist">Back to Dashboard</Link></Button>
                </div>
            </AppLayout>
        );
    }

    if (!party) return null;

    return (
        <AppLayout>
            <div className="space-y-8">
                 <div>
                    <Button asChild variant="outline" size="sm" className="mb-4">
                        <Link href="/dashboard/artist">← Back to Dashboard</Link>
                    </Button>
                    <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary">{party.title}</h1>
                    <p className="text-muted-foreground text-base">Post-Event Analytics</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Attendees</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{attendees.length}</div>
                            <p className="text-xs text-muted-foreground">unique registrations</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Chat Messages</CardTitle>
                            <MessageSquare className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{chatLog.length}</div>
                            <p className="text-xs text-muted-foreground">messages sent during the event</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 items-start">
                    <Card>
                        <CardHeader>
                            <CardTitle>Attendee List</CardTitle>
                            <CardDescription>Guests who registered for your event.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-96">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Email</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {attendees.map(attendee => (
                                            <TableRow key={attendee.id}>
                                                <TableCell className="font-medium">{attendee.name}</TableCell>
                                                <TableCell>{attendee.email}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </ScrollArea>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle>Chat Log</CardTitle>
                            <CardDescription>Full transcript of the event chat.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-96 p-4 border rounded-md bg-muted/20">
                               <div className="space-y-4">
                                {chatLog.map(msg => (
                                    <div key={msg.id} className="flex items-start gap-3 text-sm">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={`https://ui-avatars.com/api/?name=${encodeURIComponent(msg.userName)}&background=random`} />
                                            <AvatarFallback>{msg.userName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-semibold text-accent">{msg.userName} {msg.userId === party.artistId && <Crown className="inline h-3 w-3 text-amber-400"/>}</p>
                                            <p className="text-foreground/90">{msg.text}</p>
                                            <p className="text-xs text-muted-foreground mt-0.5">{msg.timestamp ? new Date(msg.timestamp.seconds * 1000).toLocaleTimeString() : ''}</p>
                                        </div>
                                    </div>
                                ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
