
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadCloud, Music, Tag, Type, Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { storage, db } from '@/lib/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const genres = ["Pop", "Rock", "Hip Hop", "Electronic", "R&B", "Country", "Jazz", "Classical", "Other"];
const feedbackTiers = [
  { id: "focus-group", name: "Focus Group" },
  { id: "premium-review", name: "Premium Review" },
  { id: "ar-special", name: "A&R Special" },
];

export function SongUploadForm() {
  const [songTitle, setSongTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [songFile, setSongFile] = useState<File | null>(null);
  const [lyrics, setLyrics] = useState('');
  const [tier, setTier] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { currentUser } = useAuth();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Basic validation for file type and size (optional)
      const file = e.target.files[0];
      if (!['audio/mpeg', 'audio/wav', 'audio/mp3'].includes(file.type)) {
        toast({ title: "Invalid File Type", description: "Please upload an MP3 or WAV file.", variant: "destructive" });
        setSongFile(null);
        e.target.value = ''; // Clear the input
        return;
      }
      // Example: Max 10MB file size
      if (file.size > 10 * 1024 * 1024) {
        toast({ title: "File Too Large", description: "Maximum file size is 10MB.", variant: "destructive" });
        setSongFile(null);
        e.target.value = ''; // Clear the input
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
    // Reset file input visually if possible (depends on browser/component)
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

    try {
      // 1. Upload file to Firebase Storage
      const filePath = `songs/${currentUser.uid}/${Date.now()}_${songFile.name}`;
      const storageRef = ref(storage, filePath);
      const uploadTask = uploadBytesResumable(storageRef, songFile);

      // Optional: Monitor upload progress
      // uploadTask.on('state_changed', (snapshot) => {
      //   const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      //   console.log('Upload is ' + progress + '% done');
      // });

      await uploadTask; // Wait for upload to complete

      const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

      // 2. Save song metadata to Firestore
      await addDoc(collection(db, "songs"), {
        artistId: currentUser.uid,
        artistDisplayName: currentUser.displayName || 'Anonymous Artist',
        songTitle: songTitle.trim(),
        genre,
        songFileUrl: downloadURL,
        storagePath: filePath, // Store path for potential future management (e.g., deletion)
        lyrics: lyrics.trim(),
        tier,
        submittedAt: serverTimestamp(),
        status: "submitted", // Initial status
        feedbackCount: 0,
      });

      toast({ title: "Song Submitted!", description: `${songTitle} has been successfully uploaded for review.` });
      resetForm();

    } catch (error: any) {
      console.error("Error submitting song:", error);
      toast({ title: "Submission Failed", description: error.message || "Could not submit song. Please try again.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center">
          <UploadCloud className="h-8 w-8 mr-3 text-primary" />
          Submit Your Song
        </CardTitle>
        <CardDescription>
          Upload your track (MP3 or WAV, max 10MB) and provide details to get valuable feedback.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" id="song-upload-form">
          <div className="space-y-2">
            <Label htmlFor="songTitle">Song Title</Label>
            <div className="relative">
              <Music className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="songTitle"
                type="text"
                placeholder="e.g., My Awesome Track"
                value={songTitle}
                onChange={(e) => setSongTitle(e.target.value)}
                required
                className="pl-10"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="genre">Genre</Label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
               <Select onValueChange={setGenre} value={genre} disabled={isLoading}>
                <SelectTrigger id="genre" className="pl-10">
                  <SelectValue placeholder="Select genre" />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((g) => (
                    <SelectItem key={g} value={g}>{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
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
            {songFile && <p className="text-sm text-muted-foreground mt-1">Selected: {songFile.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lyrics">Lyrics (Optional)</Label>
            <div className="relative">
              <Type className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Textarea
                id="lyrics"
                placeholder="Paste your song lyrics here..."
                value={lyrics}
                onChange={(e) => setLyrics(e.target.value)}
                rows={6}
                className="pl-10"
                disabled={isLoading}
              />
            </div>
          </div>

           <div className="space-y-2">
            <Label htmlFor="tier">Feedback Tier</Label>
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
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button 
            type="submit" 
            form="song-upload-form" 
            className="w-full text-lg py-3" 
            disabled={isLoading || !currentUser}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            "Upload and Submit for Review"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
