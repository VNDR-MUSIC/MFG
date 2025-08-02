
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Loader2, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const genres = ["Pop", "Rock", "Hip Hop", "Electronic", "R&B", "Country", "Jazz", "Classical", "Folk", "Metal", "Indie", "Alternative"];

export default function ListenerPreferencesPage() {
  const { currentUser, loading: authLoading } = useAuth();
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (currentUser) {
      const fetchPreferences = async () => {
        setIsLoading(true);
        const prefDocRef = doc(db, 'userPreferences', currentUser.uid);
        const docSnap = await getDoc(prefDocRef);
        if (docSnap.exists()) {
          setSelectedGenres(docSnap.data().genres || []);
        }
        setIsLoading(false);
      };
      fetchPreferences();
    }
  }, [currentUser]);

  const handleGenreChange = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  const handleSave = async () => {
    if (!currentUser) {
      toast({ title: "Not authenticated", variant: "destructive" });
      return;
    }
    setIsSaving(true);
    try {
      const prefDocRef = doc(db, 'userPreferences', currentUser.uid);
      await setDoc(prefDocRef, { genres: selectedGenres }, { merge: true });
      toast({ title: "Preferences Saved", description: "Your genre preferences have been updated." });
    } catch (error) {
      console.error("Error saving preferences: ", error);
      toast({ title: "Save Failed", description: "Could not save your preferences.", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading || isLoading) {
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
      <div className="max-w-2xl mx-auto space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Listener Preferences</h1>
          <p className="text-muted-foreground text-base">Manage your music genre preferences to receive relevant review invites.</p>
        </section>

        <Card className="bg-card/80">
          <CardHeader>
            <CardTitle className="text-xl">Your Favorite Genres</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6 text-sm">
              Select the genres you enjoy listening to the most. This helps us match you with music you'll love reviewing.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {genres.map(genre => (
                <div key={genre} className="flex items-center space-x-2">
                  <Checkbox
                    id={genre}
                    checked={selectedGenres.includes(genre)}
                    onCheckedChange={() => handleGenreChange(genre)}
                  />
                  <Label htmlFor={genre} className="cursor-pointer text-sm">
                    {genre}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
           <CardFooter>
            <Button onClick={handleSave} disabled={isSaving} className="w-full md:w-auto ml-auto">
              {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Saving...</> : <><Save className="mr-2 h-4 w-4"/>Save Preferences</>}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
}
