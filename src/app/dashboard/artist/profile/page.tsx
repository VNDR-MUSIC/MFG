
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, Upload, Music, Twitter, Instagram, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { db, storage } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { updateProfile } from 'firebase/auth';
import Image from 'next/image';
import Link from 'next/link';

const defaultProfilePic = 'https://picsum.photos/seed/avatar/128/128';

export default function ArtistProfilePage() {
  const { currentUser, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [profilePictureUrl, setProfilePictureUrl] = useState(defaultProfilePic);
  const [spotifyLink, setSpotifyLink] = useState('');
  const [appleMusicLink, setAppleMusicLink] = useState('');
  const [twitterLink, setTwitterLink] = useState('');
  const [instagramLink, setInstagramLink] = useState('');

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
            setProfilePictureUrl(data.profilePictureUrl || currentUser.photoURL || defaultProfilePic);
            setSpotifyLink(data.spotifyLink || '');
            setAppleMusicLink(data.appleMusicLink || '');
            setTwitterLink(data.twitterLink || '');
            setInstagramLink(data.instagramLink || '');
        } else {
            // Pre-fill from auth if no firestore doc exists yet
            setDisplayName(currentUser.displayName || '');
            setProfilePictureUrl(currentUser.photoURL || defaultProfilePic);
        }
        setIsLoadingData(false);
      };
      fetchProfileData();
    }
  }, [currentUser]);

  const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
       if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast({ title: "Image Too Large", description: "Profile picture must be under 2MB.", variant: "destructive" });
        return;
      }
      setProfilePictureFile(file);
      setProfilePictureUrl(URL.createObjectURL(file)); // Show preview
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast({ title: "Not Authenticated", description: "Please log in again.", variant: "destructive" });
      return;
    }

    setIsSaving(true);
    let newProfilePictureUrl = profilePictureUrl;

    try {
      // 1. Upload new profile picture if one was selected
      if (profilePictureFile) {
        const storageRef = ref(storage, `profile-pictures/${currentUser.uid}`);
        await uploadBytes(storageRef, profilePictureFile);
        newProfilePictureUrl = await getDownloadURL(storageRef);
      }

      // 2. Update Firebase Auth profile
      await updateProfile(currentUser, {
        displayName: displayName,
        photoURL: newProfilePictureUrl,
      });

      // 3. Update Firestore user document
      const userDocRef = doc(db, 'users', currentUser.uid);
      await setDoc(userDocRef, {
        displayName,
        bio,
        profilePictureUrl: newProfilePictureUrl,
        spotifyLink,
        appleMusicLink,
        twitterLink,
        instagramLink,
      }, { merge: true }); // Use merge to avoid overwriting other fields like 'role'

      toast({ title: "Profile Saved!", description: "Your artist profile has been updated." });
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
          <p className="text-muted-foreground mb-6 text-sm">Please log in to view your artist profile.</p>
          <Button asChild><Link href="/login">Login</Link></Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Artist Profile</h1>
          <p className="text-muted-foreground text-base">Manage your public-facing artist information.</p>
        </section>

        <form onSubmit={handleSubmit}>
          <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20">
            <CardHeader>
              <CardTitle className="text-xl">Edit Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1 space-y-4 flex flex-col items-center text-center">
                  <div className="relative">
                      <Image
                        src={profilePictureUrl}
                        alt="Profile Picture"
                        width={128}
                        height={128}
                        className="rounded-full object-cover w-32 h-32 border-4 border-primary/50"
                        data-ai-hint="profile picture"
                      />
                       <Button asChild size="icon" className="absolute bottom-1 right-1 h-8 w-8">
                         <Label htmlFor="profilePicture" className="cursor-pointer">
                            <Upload className="h-4 w-4"/>
                            <span className="sr-only">Upload</span>
                         </Label>
                       </Button>
                       <Input id="profilePicture" type="file" accept="image/png, image/jpeg" className="hidden" onChange={handlePictureChange} disabled={isSaving}/>
                  </div>
                  <p className="text-xs text-muted-foreground">Click the icon to upload a new photo (max 2MB).</p>
              </div>

              <div className="md:col-span-2 space-y-6">
                <div className="space-y-1.5">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Your artist or band name" required disabled={isSaving}/>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="bio">Your Bio</Label>
                  <Textarea id="bio" value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell listeners about yourself..." rows={5} disabled={isSaving}/>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-card/80 shadow-2xl shadow-primary/10 border-border/20 mt-6">
            <CardHeader>
              <CardTitle className="text-xl">Links & Socials</CardTitle>
              <CardDescription>Add links to your music and social media profiles.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <Label htmlFor="spotifyLink">Spotify URL</Label>
                  <div className="relative">
                      <Music className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="spotifyLink" value={spotifyLink} onChange={e => setSpotifyLink(e.target.value)} placeholder="https://open.spotify.com/artist/..." className="pl-9" disabled={isSaving}/>
                  </div>
                </div>
                 <div className="space-y-1.5">
                  <Label htmlFor="appleMusicLink">Apple Music URL</Label>
                  <div className="relative">
                      <Music className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="appleMusicLink" value={appleMusicLink} onChange={e => setAppleMusicLink(e.target.value)} placeholder="https://music.apple.com/us/artist/..." className="pl-9" disabled={isSaving}/>
                  </div>
                </div>
                 <div className="space-y-1.5">
                  <Label htmlFor="twitterLink">Twitter (X) Profile URL</Label>
                  <div className="relative">
                      <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="twitterLink" value={twitterLink} onChange={e => setTwitterLink(e.target.value)} placeholder="https://x.com/yourprofile" className="pl-9" disabled={isSaving}/>
                  </div>
                </div>
                 <div className="space-y-1.5">
                  <Label htmlFor="instagramLink">Instagram Profile URL</Label>
                  <div className="relative">
                      <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="instagramLink" value={instagramLink} onChange={e => setInstagramLink(e.target.value)} placeholder="https://instagram.com/yourprofile" className="pl-9" disabled={isSaving}/>
                  </div>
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
