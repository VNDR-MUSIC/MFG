
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import Link from 'next/link';

export default function ListenerProfilePage() {
  const { currentUser, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');

  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  useEffect(() => {
    if (currentUser) {
      const fetchProfileData = async () => {
        setIsLoadingData(true);
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDocSnap = await getDoc(userDocRef);
        if (userDocSnap.exists()) {
            const data = userDocSnap.data();
            setDisplayName(data.displayName || currentUser.displayName || '');
            setBio(data.bio || '');
        } else {
            setDisplayName(currentUser.displayName || '');
        }
        setIsLoadingData(false);
      };
      fetchProfileData();
    }
  }, [currentUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast({ title: "Not Authenticated", description: "Please log in again.", variant: "destructive" });
      return;
    }

    setIsSaving(true);
    try {
      await updateProfile(currentUser, { displayName });
      const userDocRef = doc(db, 'users', currentUser.uid);
      await setDoc(userDocRef, {
        displayName,
        bio,
      }, { merge: true });

      toast({ title: "Profile Saved!", description: "Your listener profile has been updated." });
    } catch (error) {
      console.error("Error saving profile:", error);
      toast({ title: "Save Failed", description: "Could not save your profile. Please try again.", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };
  
  if (authLoading || isLoadingData) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }
  
   if (!currentUser) {
    return (
      <AppLayout>
        <div className="text-center py-10">
          <h1 className="font-headline text-2xl font-bold text-primary mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-6 text-sm">Please log in to view your profile.</p>
          <Button asChild><Link href="/login">Login</Link></Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Listener Profile</h1>
          <p className="text-muted-foreground text-base">Manage your public information and bio.</p>
        </section>

        <form onSubmit={handleSubmit}>
          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="text-xl">Edit Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="space-y-1.5">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Your name or alias" required disabled={isSaving}/>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="bio">Your Bio (Optional)</Label>
                  <Textarea id="bio" value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell artists a little about your music taste..." rows={5} disabled={isSaving}/>
                </div>
            </CardContent>
            <CardFooter>
               <Button type="submit" className="w-full md:w-auto ml-auto" disabled={isSaving}>
                  {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Saving...</> : <><Save className="mr-2 h-4 w-4"/>Save Profile</>}
               </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </AppLayout>
  );
}
