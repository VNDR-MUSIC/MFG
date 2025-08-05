
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadCloud, Music, Tag, Type, Loader2, Info, HelpCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { storage, db } from '@/lib/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp, doc, updateDoc, writeBatch } from 'firebase/firestore';
import { VsdLogo } from "@/components/layout/VsdLogo";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { critiqueSong } from '@/ai/flows/critique-song-flow';
import { getGenresFromBundle } from '@/lib/actions';

const VSD_PURCHASE_URL = "https://vsd.network";

const feedbackTiers = [
  { id: "ai-critique", name: "AI-Generated Critique (5 VSD)" },
  { id: "premium-review", name: "Premium Review (99 VSD)" },
  { id: "ar-special", name: "A&R Special (199 VSD)" },
];

const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

export function SongUploadForm() {
  const [songTitle, setSongTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [genres, setGenres] = useState<{ id: string; name: string }[]>([]);
  const [loadingGenres, setLoadingGenres] = useState(true);
  const [songFile, setSongFile] = useState<File | null>(null);
  const [lyrics, setLyrics] = useState('');
  const [tier, setTier] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Submitting...');

  const { currentUser } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    async function fetchGenres() {
        try {
            setLoadingGenres(true);
            const fetchedGenres = await getGenresFromBundle();
            setGenres(fetchedGenres);
        } catch (error) {
            console.error("Failed to fetch genres:", error);
            toast({
                title: "Could not load genres",
                description: "Falling back to default list. Please try again later.",
                variant: "destructive",
            });
            // Fallback to a hardcoded list if the bundle fails
            setGenres([
                { id: "pop", name: "Pop" },
                { id: "rock", name: "Rock" },
                { id: "hip-hop", name: "Hip Hop" },
                { id: "electronic", name: "Electronic" },
                { id: "r-and-b", name: "R&B" },
                { id: "country", name: "Country" },
                { id: "jazz", name: "Jazz" },
                { id: "classical", name: "Classical" },
                { id: "other", name: "Other" },
            ]);
        } finally {
            setLoadingGenres(false);
        }
    }
    fetchGenres();
  }, [toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!['audio/mpeg', 'audio/wav', 'audio/mp3'].includes(file.type)) {
        toast({ title: "Invalid File Type", description: "Please upload an MP3 or WAV file.", variant: "destructive" });
        setSongFile(null);
        e.target.value = ''; 
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast({ title: "File Too Large", description: "Maximum file size is 10MB.", variant: "destructive" });
        setSongFile(null);
        e.target.value = ''; 
        return;
      }
      setSongFile(file);
    }
  };

  const resetForm = () => {
    setSongTitle('');
    setGenre('');
    setSongFile(null);
    setLyrics('');
    setTier('');
    const fileInput = document.getElementById('songFile') as HTMLInputElement;
    if (fileInput) {
        fileInput.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast({ title: "Not Authenticated", description: "Please login to submit a song.", variant: "destructive" });
      return;
    }
    if (!songFile) {
      toast({ title: "No Song File", description: "Please select a song file to upload.", variant: "destructive" });
      return;
    }
    if (!songTitle.trim() || !genre || !tier) {
        toast({ title: "Missing Fields", description: "Please fill in Song Title, Genre, and Feedback Tier.", variant: "destructive" });
        return;
    }

    setIsLoading(true);
    setLoadingMessage('Uploading song...');

    try {
      const filePath = `songs/${currentUser.uid}/${Date.now()}_${songFile.name}`;
      const storageRef = ref(storage, filePath);
      const uploadTask = uploadBytesResumable(storageRef, songFile);
      await uploadTask; 
      const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

      const songDocRef = await addDoc(collection(db, "songs"), {
        artistId: currentUser.uid,
        artistDisplayName: currentUser.displayName || 'Anonymous Artist',
        songTitle: songTitle.trim(),
        genre,
        songFileUrl: downloadURL,
        storagePath: filePath, 
        lyrics: lyrics.trim(),
        tier,
        submittedAt: serverTimestamp(),
        status: "submitted", 
        feedbackCount: 0,
      });

      if (tier === 'ai-critique') {
        setLoadingMessage('Generating AI critique...');
        try {
            const audioDataUri = await fileToDataUri(songFile);
            const critiqueResult = await critiqueSong({
                songTitle: songTitle.trim(),
                artistName: currentUser.displayName || 'Anonymous Artist',
                genre,
                lyrics: lyrics.trim(),
                audioDataUri,
            });

            // Save the critique as a feedback document
            const batch = writeBatch(db);
            const feedbackCollectionRef = collection(db, 'songs', songDocRef.id, 'feedbacks');
            const newFeedbackRef = doc(feedbackCollectionRef); // Auto-generate ID

            batch.set(newFeedbackRef, {
                ...critiqueResult,
                songId: songDocRef.id,
                listenerId: 'ai-critic',
                listenerDisplayName: 'AI Music Analyst',
                submittedAt: serverTimestamp(),
            });

            batch.update(songDocRef, { 
                feedbackCount: 1,
                status: 'Feedback Received' 
            });
      
            await batch.commit();
            toast({ title: "AI Critique Generated!", description: `Your analysis for ${songTitle} is ready.` });
        } catch(aiError: any) {
             toast({ title: "AI Critique Failed", description: "Could not generate AI critique. Please try again or contact support.", variant: "destructive" });
             // Update song status to reflect the failure
             await updateDoc(songDocRef, { status: "AI Critique Failed" });
        }
      } else {
        toast({ title: "Song Submitted!", description: `${songTitle} has been successfully uploaded for human review.` });
      }

      resetForm();

    } catch (error: any) {
      console.error("Error submitting song:", error);
      toast({ title: "Submission Failed", description: error.message || "Could not submit song. Please try again.", variant: "destructive" });
    } finally {
      setIsLoading(false);
      setLoadingMessage('Submitting...');
    }
  };

  return (
    <TooltipProvider>
    <Card className="w-full max-w-2xl mx-auto bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center">
          <UploadCloud className="h-7 w-7 mr-3 text-primary" />
          Submit Your Song
        </CardTitle>
        <CardDescription className="text-sm">
          Upload your track (MP3 or WAV, max 10MB) and provide details to get valuable feedback. Payments are made using VSD Tokens.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" id="song-upload-form">
          <div className="space-y-1.5">
            <Label htmlFor="songTitle">Song Title</Label>
            <div className="relative">
              <Music className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="songTitle"
                type="text"
                placeholder="e.g., My Awesome Track"
                value={songTitle}
                onChange={(e) => setSongTitle(e.target.value)}
                required
                className="pl-9"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="genre">Genre</Label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               <Select onValueChange={setGenre} value={genre} disabled={isLoading || loadingGenres}>
                <SelectTrigger id="genre" className="pl-9">
                  <SelectValue placeholder={loadingGenres ? "Loading genres..." : "Select genre"} />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((g) => (
                    <SelectItem key={g.id} value={g.name}>{g.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <Label htmlFor="songFile">Song File (MP3, WAV - Max 10MB)</Label>
            <Input
              id="songFile"
              type="file"
              accept=".mp3,.wav,audio/mpeg,audio/wav"
              onChange={handleFileChange}
              required
              className="file:text-primary file:font-semibold file:bg-primary/10 hover:file:bg-primary/20 file:rounded-md file:border-0"
              disabled={isLoading}
            />
            {songFile && <p className="text-xs text-muted-foreground mt-1">Selected: {songFile.name}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="lyrics">Lyrics (Optional)</Label>
            <div className="relative">
              <Type className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="lyrics"
                placeholder="Paste your song lyrics here..."
                value={lyrics}
                onChange={(e) => setLyrics(e.target.value)}
                rows={6}
                className="pl-9"
                disabled={isLoading}
              />
            </div>
          </div>

           <div className="space-y-1.5">
                <Label htmlFor="tier" className="flex items-center gap-2">
                    Feedback Tier (Paid with VSD Tokens)
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help"/>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="max-w-xs text-sm">VSD Tokens are a cryptocurrency used for transactions on our platform. Select a tier to see the cost.</p>
                        </TooltipContent>
                    </Tooltip>
                </Label>
            <Select onValueChange={setTier} value={tier} required disabled={isLoading}>
              <SelectTrigger id="tier">
                <SelectValue placeholder="Select feedback tier" />
              </SelectTrigger>
              <SelectContent>
                {feedbackTiers.map((t) => (
                  <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Alert variant="default" className="mt-2 bg-card border-input">
                <Info className="h-4 w-4 text-accent" />
                <AlertDescription className="text-xs text-muted-foreground flex items-center gap-2">
                    Song submissions require VSD Tokens.
                    <Button variant="link" size="sm" asChild className="p-0 h-auto text-xs">
                        <Link href={VSD_PURCHASE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                            <VsdLogo className="h-4 w-4"/>
                            Purchase VSD Tokens
                        </Link>
                    </Button>
                </AlertDescription>
            </Alert>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button 
            type="submit" 
            form="song-upload-form" 
            className="w-full text-base py-3" 
            disabled={isLoading || !currentUser}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {loadingMessage}
            </>
          ) : (
            "Upload and Submit for Review"
          )}
        </Button>
      </CardFooter>
    </Card>
    </TooltipProvider>
  );
}
