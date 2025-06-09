
'use client';

import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"; // Added CardFooter
import { User, Upload, Image as ImageIcon, Loader2, Save, Link as LinkIcon, Disc, Music2, Twitter as TwitterIcon, Instagram as InstagramIcon } from "lucide-react";
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { db, storage, auth as firebaseAuth } from '@/lib/firebase'; // Renamed auth to firebaseAuth to avoid conflict
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { updateProfile as updateAuthProfile } from 'firebase/auth'; // Renamed updateProfile to avoid conflict
import Image from 'next/image'; // For image preview

interface ProfileFormState {
  displayName: string;
  bio: string;
  profilePictureUrl: string;
  profilePictureFile: File | null;
  spotifyLink: string;
  appleMusicLink: string;
  twitterLink: string;
  instagramLink: string;
}

export default function ArtistProfilePage() {
  const { currentUser, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [profile, setProfile] = useState<ProfileFormState>({
    displayName: '',
    bio: '',
    profilePictureUrl: '',
    profilePictureFile: null,
    spotifyLink: '',
    appleMusicLink: '',
    twitterLink: '',
    instagramLink: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      const fetchProfile = async () => {
        setIsLoading(true);
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            const userData = userDocSnap.data();
            setProfile({
              displayName: userData.displayName || currentUser.displayName || '',
              bio: userData.bio || '',
              profilePictureUrl: userData.profilePictureUrl || currentUser.photoURL || '',
              profilePictureFile: null,
              spotifyLink: userData.spotifyLink || '',
              appleMusicLink: userData.appleMusicLink || '',
              twitterLink: userData.twitterLink || '',
              instagramLink: userData.instagramLink || '',
            });
            if (userData.profilePictureUrl || currentUser.photoURL) {
              setPreviewImage(userData.profilePictureUrl || currentUser.photoURL);
            }
          } else {
            // Initialize with auth data if no Firestore doc (should be rare after signup fix)
            setProfile(prev => ({
                ...prev,
                displayName: currentUser.displayName || '',
                profilePictureUrl: currentUser.photoURL || '',
            }));
            if (currentUser.photoURL) setPreviewImage(currentUser.photoURL);
          }
        } catch (error) {
          console.error("Error fetching profile:", error);
          toast({ title: "Error", description: "Could not fetch profile data.", variant: "destructive" });
        } finally {
          setIsLoading(false);
        }
      };
      fetchProfile();
    } else if (!authLoading) {
        setIsLoading(false); // Not logged in, stop loading
    }
  }, [currentUser, authLoading, toast]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
          toast({ title: "Image too large", description: "Profile picture must be under 2MB.", variant: "destructive"});
          return;
      }
      setProfile(prev => ({ ...prev, profilePictureFile: file }));
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast({ title: "Not Authenticated", description: "Please login.", variant: "destructive" });
      return;
    }
    setIsSaving(true);
    try {
      let newProfilePictureUrl = profile.profilePictureUrl;
      if (profile.profilePictureFile) {
        const imageRef = ref(storage, `profile-pictures/${currentUser.uid}/${profile.profilePictureFile.name}`);
        await uploadBytes(imageRef, profile.profilePictureFile);
        newProfilePictureUrl = await getDownloadURL(imageRef);
      }

      // Update Firebase Auth profile
      if (firebaseAuth.currentUser) { // Ensure currentUser on firebaseAuth is used
        await updateAuthProfile(firebaseAuth.currentUser, {
          displayName: profile.displayName,
          photoURL: newProfilePictureUrl || null, // Ensure it's null if empty, not undefined
        });
      }
      
      // Update Firestore user document
      const userDocRef = doc(db, 'users', currentUser.uid);
      await setDoc(userDocRef, {
        uid: currentUser.uid,
        email: currentUser.email,
        displayName: profile.displayName,
        bio: profile.bio,
        profilePictureUrl: newProfilePictureUrl,
        spotifyLink: profile.spotifyLink,
        appleMusicLink: profile.appleMusicLink,
        twitterLink: profile.twitterLink,
        instagramLink: profile.instagramLink,
        updatedAt: new Date(), // Using client-side date, serverTimestamp() is better but more complex for setDoc with merge
      }, { merge: true });

      toast({ title: "Profile Updated", description: "Your profile has been successfully updated." });
      setProfile(prev => ({...prev, profilePictureUrl: newProfilePictureUrl, profilePictureFile: null}));

    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast({ title: "Update Failed", description: error.message || "Could not update profile.", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || authLoading) {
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
      <div className="max-w-2xl mx-auto space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Artist Profile</h1>
          <p className="text-muted-foreground text-base">Manage your public-facing artist information.</p>
        </section>

        <form onSubmit={handleSubmit}>
          <Card className="bg-card shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl">Edit Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                {previewImage ? (
                  <Image src={previewImage} alt="Profile Preview" width={80} height={80} className="rounded-full object-cover" />
                ) : (
                  <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                    <ImageIcon className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}
                <div className="space-y-1.5 flex-grow">
                  <Label htmlFor="profilePictureFile">Profile Picture (Max 2MB)</Label>
                  <Input
                    id="profilePictureFile"
                    name="profilePictureFile"
                    type="file"
                    accept="image/png, image/jpeg, image/gif"
                    onChange={handleFileChange}
                    disabled={isSaving}
                    className="file:text-primary file:font-semibold file:bg-primary/10 hover:file:bg-primary/20 file:rounded-md file:border-0"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="displayName">Display Name</Label>
                 <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="displayName" name="displayName" type="text" placeholder="Your Artist Name" value={profile.displayName} onChange={handleInputChange} required disabled={isSaving} className="pl-9"/>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bio">Bio (Max 500 characters)</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  placeholder="Tell listeners about yourself and your music..."
                  value={profile.bio}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={500}
                  disabled={isSaving}
                />
              </div>

              <h3 className="font-headline text-md font-semibold pt-2 border-t border-border">Streaming & Social Links</h3>
              
              <div className="space-y-1.5">
                <Label htmlFor="spotifyLink">Spotify Link</Label>
                 <div className="relative">
                    <Disc className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="spotifyLink" name="spotifyLink" type="url" placeholder="https://open.spotify.com/artist/..." value={profile.spotifyLink} onChange={handleInputChange} disabled={isSaving} className="pl-9"/>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="appleMusicLink">Apple Music Link</Label>
                 <div className="relative">
                    <Music2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="appleMusicLink" name="appleMusicLink" type="url" placeholder="https://music.apple.com/us/artist/..." value={profile.appleMusicLink} onChange={handleInputChange} disabled={isSaving} className="pl-9"/>
                </div>
              </div>
               <div className="space-y-1.5">
                <Label htmlFor="twitterLink">Twitter/X Link</Label>
                 <div className="relative">
                    <TwitterIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="twitterLink" name="twitterLink" type="url" placeholder="https://twitter.com/yourprofile" value={profile.twitterLink} onChange={handleInputChange} disabled={isSaving} className="pl-9"/>
                </div>
              </div>
               <div className="space-y-1.5">
                <Label htmlFor="instagramLink">Instagram Link</Label>
                 <div className="relative">
                    <InstagramIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="instagramLink" name="instagramLink" type="url" placeholder="https://instagram.com/yourprofile" value={profile.instagramLink} onChange={handleInputChange} disabled={isSaving} className="pl-9"/>
                </div>
              </div>

            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full text-base py-3" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-5 w-5" /> Save Profile
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </AppLayout>
  );
}
