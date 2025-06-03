'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadCloud, Music, Tag, Type } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSongFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement Firebase Storage upload and Firestore data submission
    console.log('Submitting song:', { songTitle, genre, songFile, lyrics, tier });
    // Reset form or show success message
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center">
          <UploadCloud className="h-8 w-8 mr-3 text-primary" />
          Submit Your Song
        </CardTitle>
        <CardDescription>
          Upload your track and provide details to get valuable feedback.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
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
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="genre">Genre</Label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
               <Select onValueChange={setGenre} value={genre}>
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
            <Label htmlFor="songFile">Song File (MP3, WAV)</Label>
            <Input
              id="songFile"
              type="file"
              accept=".mp3,.wav"
              onChange={handleFileChange}
              required
              className="file:text-primary file:font-semibold file:bg-primary/10 hover:file:bg-primary/20 file:rounded-md file:border-0"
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
              />
            </div>
          </div>

           <div className="space-y-2">
            <Label htmlFor="tier">Feedback Tier</Label>
            <Select onValueChange={setTier} value={tier} required>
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
        <Button type="submit" form="song-upload-form" className="w-full text-lg py-3" onClick={handleSubmit}>
          Upload and Submit for Review
        </Button>
      </CardFooter>
    </Card>
  );
}
