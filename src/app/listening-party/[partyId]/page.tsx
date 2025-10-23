
'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, onSnapshot, query, orderBy, addDoc, serverTimestamp, writeBatch, updateDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Send, Heart, Music, Mic, Users, Play, Pause, AlertTriangle, DoorOpen, Crown, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import placeholderImages from "@/app/lib/placeholder-images.json";

interface PartyDetails {
    id: string;
    title: string;
    artistDisplayName: string;
    artistId: string;
    eventTimestamp: { seconds: number, nanoseconds: number };
    status: 'scheduled' | 'live' | 'finished' | 'cancelled';
}

interface ChatMessage {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    text: string;
    type: 'user' | 'system';
    timestamp: any;
}

interface Attendee {
    id: string;
    name: string;
    email: string;
    joinedAt: any;
}

const mockSongs = [
    { title: "Intro | The Awakening", duration: "1:45" },
    { title: "City of Neon Dreams", duration: "3:30" },
    { title: "Midnight Drive", duration: "4:15" },
    { title: "Echoes in the Rain", duration: "3:50" },
    { title: "Lost in the Static", duration: "2:55" },
    { title: "Finale | New Dawn", duration: "5:20" },
];

export default function ListeningPartyRoom() {
    const params = useParams();
    const router = useRouter();
    const partyId = params.partyId as string;
    const { currentUser, userRole, loading: authLoading } = useAuth();

    const [party, setParty] = useState<PartyDetails | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [attendees, setAttendees] = useState<Attendee[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isAuthorized, setIsAuthorized] = useState(false);
    
    const [isPlaying, setIsPlaying] = useState(false);
    const [isQandA, setIsQandA] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!partyId || authLoading) return;
        if (!currentUser) {
            setError("You must be logged in to access this page.");
            setIsLoading(false);
            return;
        }

        const partyDocRef = doc(db, 'listeningParties', partyId);
        
        // Check registration for non-host users
        const checkRegistration = async () => {
             const regRef = doc(db, `listeningParties/${partyId}/registrations`, currentUser.uid);
             const regSnap = await getDoc(regRef);
             return regSnap.exists();
        }

        const unsubscribeParty = onSnapshot(partyDocRef, async (docSnap) => {
            if (docSnap.exists()) {
                const partyData = { id: docSnap.id, ...docSnap.data() } as PartyDetails;
                setParty(partyData);
                const isHost = partyData.artistId === currentUser.uid;
                
                if (isHost || userRole === 'admin') {
                    setIsAuthorized(true);
                } else {
                    const isRegistered = await checkRegistration();
                    if(isRegistered) {
                        setIsAuthorized(true);
                    } else {
                        setError("You have not registered for this party.");
                        setIsAuthorized(false);
                        // Redirect to lobby page
                        router.push(`/party/${partyId}`);
                    }
                }
            } else {
                setError("Listening party not found.");
            }
            setIsLoading(false);
        }, (err) => {
            console.error("Error fetching party:", err);
            setError("Failed to load party details.");
            setIsLoading(false);
        });

        // Subscribe to messages and attendees only if authorized
        let unsubscribeMessages: Function | null = null;
        let unsubscribeAttendees: Function | null = null;
        
        if (isAuthorized) {
            const messagesQuery = query(collection(db, `listeningParties/${partyId}/messages`), orderBy("timestamp", "asc"));
            unsubscribeMessages = onSnapshot(messagesQuery, (querySnapshot) => {
                const msgs: ChatMessage[] = [];
                querySnapshot.forEach((doc) => {
                    msgs.push({ id: doc.id, ...doc.data() } as ChatMessage);
                });
                setMessages(msgs);
            });

            const attendeesQuery = query(collection(db, `listeningParties/${partyId}/registrations`), orderBy("joinedAt", "asc"));
            unsubscribeAttendees = onSnapshot(attendeesQuery, (querySnapshot) => {
                const att: Attendee[] = [];
                querySnapshot.forEach((doc) => {
                    att.push({ id: doc.id, ...doc.data() } as Attendee);
                });
                setAttendees(att);
            });
        }

        return () => {
            unsubscribeParty();
            if (unsubscribeMessages) unsubscribeMessages();
            if (unsubscribeAttendees) unsubscribeAttendees();
        };

    }, [partyId, currentUser, authLoading, isAuthorized, router, userRole]);


    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    
    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === "" || !currentUser || !isAuthorized) return;
        
        await addDoc(collection(db, `listeningParties/${partyId}/messages`), {
            userId: currentUser.uid,
            userName: currentUser.displayName || "Anonymous",
            userAvatar: currentUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.displayName || 'A')}&background=random`,
            text: newMessage,
            type: 'user',
            timestamp: serverTimestamp(),
        });
        setNewMessage("");
    };

    const handleSendReaction = (reaction: string) => {
        // In a real app, this would be a different type of message
        console.log(`Sending reaction: ${reaction}`);
    }

    const updatePartyStatus = async (status: 'live' | 'finished' | 'scheduled' | 'cancelled') => {
        const partyDocRef = doc(db, 'listeningParties', partyId);
        await updateDoc(partyDocRef, { status });
    };

    if (isLoading || authLoading) {
        return <div className="h-screen w-screen flex items-center justify-center bg-background text-foreground"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>
    }
    
    if (error || !isAuthorized) {
        return (
            <div className="h-screen w-screen flex items-center justify-center bg-background text-red-500">
                <Card className="w-full max-w-md mx-auto">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><AlertTriangle/> Access Denied</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{error || "You are not authorized to view this page."}</p>
                        <Button asChild className="mt-4 w-full"><Link href="/dashboard/artist">Go to Dashboard</Link></Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (!party) return null;

    const isHost = currentUser?.uid === party.artistId;

    return (
        <div className="h-screen w-screen flex flex-col bg-gradient-to-br from-background to-[#120129] text-foreground font-body">
            {/* Header */}
            <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-white/10 bg-black/20 backdrop-blur-sm">
                <div>
                    <h1 className="font-headline text-xl text-primary font-bold">{party.title}</h1>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">by {party.artistDisplayName} <Badge variant="outline" className={`capitalize ${party.status === 'live' ? 'border-green-500 text-green-500' : ''}`}>{party.status}</Badge></p>
                </div>
                 <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-accent" />
                        <span>{attendees.length} watching</span>
                    </div>
                    {isHost && (
                        <div className="flex items-center gap-2">
                            {party.status === 'scheduled' && <Button size="sm" onClick={() => updatePartyStatus('live')} variant="default"><Play className="h-4 w-4 mr-2"/>Start Party</Button>}
                            {party.status === 'live' && <Button size="sm" onClick={() => updatePartyStatus('finished')} variant="destructive"><CheckCircle className="h-4 w-4 mr-2"/>End Party</Button>}
                            <Button size="sm" onClick={() => setIsQandA(!isQandA)} variant={isQandA ? "secondary" : "outline"}>
                                <Mic className="h-4 w-4 mr-2"/>
                                {isQandA ? "Q&A Active" : "Start Q&A"}
                            </Button>
                         </div>
                    )}
                </div>
            </header>

            <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
                {/* Main Content (Player & Tracklist) */}
                <main className="flex-1 flex flex-col p-6 overflow-y-auto">
                    <Card className="w-full max-w-4xl mx-auto bg-black/30 border-primary/20 shadow-2xl shadow-primary/10 backdrop-blur-lg">
                        <CardHeader>
                            <CardTitle className="font-headline text-3xl text-center">Now Playing</CardTitle>
                            <CardDescription className="text-center text-lg">{mockSongs[1].title}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center space-y-6 p-8">
                             <div className="relative w-64 h-64">
                                <Image src={placeholderImages.albumCoverArt.src} alt="Album Art" className="rounded-lg shadow-2xl shadow-black" width={256} height={256} data-ai-hint={placeholderImages.albumCoverArt.hint} />
                                <div className="absolute inset-0 bg-black/20 rounded-lg"></div>
                            </div>
                            {isHost && (
                                <div className="flex items-center gap-4">
                                     <Button size="lg" variant="ghost" className="rounded-full h-20 w-20" onClick={() => setIsPlaying(!isPlaying)}>
                                        {isPlaying ? <Pause className="h-10 w-10 text-primary" /> : <Play className="h-10 w-10 text-primary" />}
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="w-full max-w-4xl mx-auto bg-black/30 border-white/10 mt-6">
                        <CardHeader>
                            <CardTitle className="font-headline text-xl flex items-center gap-2"><Music className="text-accent" />Tracklist</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <ul className="space-y-2">
                                {mockSongs.map((song, index) => (
                                    <li key={index} className={`flex justify-between items-center p-2 rounded-md transition-colors ${index === 1 ? 'bg-primary/20' : 'hover:bg-white/5'}`}>
                                        <div className="flex items-center gap-3">
                                            {index === 1 && isPlaying ? <Music className="h-4 w-4 text-primary animate-pulse"/> : <span className="text-sm text-muted-foreground">{index + 1}.</span>}
                                            <p className={`${index === 1 ? 'font-bold text-primary' : ''}`}>{song.title}</p>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{song.duration}</p>
                                    </li>
                                ))}
                           </ul>
                        </CardContent>
                    </Card>
                </main>

                {/* Sidebar */}
                <aside className="w-full md:w-80 lg:w-96 flex flex-col bg-black/30 border-l border-white/10">
                     <Tabs defaultValue="chat" className="w-full flex flex-col flex-grow">
                        <TabsList className="w-full justify-around rounded-none bg-black/20">
                            <TabsTrigger value="chat">Live Chat</TabsTrigger>
                            <TabsTrigger value="attendees">Attendees ({attendees.length})</TabsTrigger>
                        </TabsList>
                        <TabsContent value="chat" className="flex-grow flex flex-col">
                           <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                                {messages.map(msg => (
                                    <div key={msg.id} className="flex items-start gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={msg.userAvatar} />
                                            <AvatarFallback>{msg.userName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="text-sm font-semibold text-accent">{msg.userName} {msg.userId === party.artistId && <Crown className="inline h-3 w-3 text-amber-400"/>}</p>
                                            {msg.type === 'user' ? (
                                                 <p className="text-sm text-foreground/90">{msg.text}</p>
                                            ) : (
                                                <p className="text-xs text-muted-foreground italic">{msg.text}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                <div ref={chatEndRef} />
                            </div>
                            <div className="p-4 border-t border-white/10 bg-black/20">
                                <div className="flex gap-2 mb-2">
                                <Button variant="outline" size="sm" onClick={() => handleSendReaction("❤️")}>❤️</Button>
                                <Button variant="outline" size="sm" onClick={() => handleSendReaction("🔥")}>🔥</Button>
                                <Button variant="outline" size="sm" onClick={() => handleSendReaction("🙌")}>🙌</Button>
                                <Button variant="outline" size="sm" onClick={() => handleSendReaction("🤯")}>🤯</Button>
                                </div>
                                <form onSubmit={handleSendMessage} className="flex gap-2">
                                    <Input 
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        placeholder="Say something..."
                                        className="bg-background border-border"
                                        disabled={!currentUser}
                                    />
                                    <Button type="submit" disabled={!currentUser || newMessage.trim() === ""}>
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </form>
                            </div>
                        </TabsContent>
                        <TabsContent value="attendees" className="flex-grow overflow-y-auto p-4 space-y-3">
                             {attendees.map(attendee => (
                                <div key={attendee.id} className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={`https://ui-avatars.com/api/?name=${encodeURIComponent(attendee.name)}&background=random`} />
                                        <AvatarFallback>{attendee.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm font-medium">{attendee.name}</span>
                                    {attendee.id === party.artistId && <Badge variant="outline" className="text-amber-400 border-amber-400">Host</Badge>}
                                </div>
                             ))}
                        </TabsContent>
                    </Tabs>
                </aside>
            </div>
        </div>
    );
}
