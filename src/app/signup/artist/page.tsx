
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Lock, User, Sparkles, Music, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile, type User as FirebaseUser } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
import { VsdLogo } from '@/components/layout/VsdLogo';

const signupSchema = z.object({
  artistName: z.string().min(2, "Artist name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  starterTokens: z.boolean().default(false),
});

const SignupVideo = () => (
    <div className="absolute inset-0 w-full h-full">
        <div style={{position: 'relative', paddingBottom: '56.25%', height: 0, width: '100%', height: '100%'}}>
            <iframe 
                src='https://player.viloud.tv/embed/channel/2968a991e17f1c819af7785fa4ee6654?autoplay=1&volume=0&controls=0&title=0&share=0&open_playlist=0&random=0' 
                style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}} 
                frameBorder='0' 
                allow='autoplay' 
                allowFullScreen>
            </iframe>
        </div>
        <div className="absolute inset-0 bg-black/50"></div>
    </div>
);

export default function ArtistSignupPage() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof signupSchema>>({
        resolver: zodResolver(signupSchema),
    });
    
    const handleUserCreationInFirestore = async (user: FirebaseUser, artistName: string) => {
        const userRef = doc(db, 'users', user.uid);
        try {
            await setDoc(userRef, {
                uid: user.uid,
                email: user.email,
                displayName: artistName.trim(),
                role: 'artist',
                createdAt: serverTimestamp(),
            }, { merge: true });
            await updateProfile(user, { displayName: artistName.trim() });
        } catch (error) {
            console.error("Firestore user creation failed: ", error);
            throw new Error("Could not create user profile.");
        }
    };

    const onSubmit = async (data: z.infer<typeof signupSchema>) => {
        setIsLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            await handleUserCreationInFirestore(userCredential.user, data.artistName);

            if(data.starterTokens) {
                // Here you would integrate with your VSD token logic, e.g., an API call.
                console.log(`User ${userCredential.user.uid} purchased starter tokens.`);
                toast({ title: "Tokens Added!", description: "100 VSD have been added to your account." });
            }

            toast({ title: "Welcome!", description: "Your artist account has been created." });
            router.push('/dashboard/artist');
        } catch (error: any) {
            toast({ title: "Signup Failed", description: error.code === 'auth/email-already-in-use' ? 'An account with this email already exists.' : error.message, variant: "destructive" });
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-transparent">
            <SignupVideo />
            <div className="w-full grid grid-cols-1 md:grid-cols-2">
                <div className="hidden md:block"></div>
                <div className="flex items-center justify-center p-4">
                    <Card className="w-full max-w-md bg-card/30 backdrop-blur-xl border-primary/20 shadow-2xl shadow-primary/20">
                        <CardHeader className="text-center">
                             <div className="flex justify-center mb-4">
                                <Music className="h-10 w-10 text-primary"/>
                            </div>
                            <CardTitle className="font-headline text-2xl">Create Your Artist Account</CardTitle>
                            <CardDescription>Join the platform and start getting data-driven feedback on your music.</CardDescription>
                        </CardHeader>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <CardContent className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="artistName">Artist/Band Name</Label>
                                    <Input {...register('artistName')} id="artistName" placeholder="Your stage name" disabled={isLoading} />
                                    {errors.artistName && <p className="text-xs text-destructive">{errors.artistName.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="email">Email</Label>
                                    <Input {...register('email')} id="email" type="email" placeholder="you@example.com" disabled={isLoading} />
                                    {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="password">Password</Label>
                                    <Input {...register('password')} id="password" type="password" placeholder="••••••••" disabled={isLoading} />
                                    {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
                                </div>
                                 <div className="space-y-1.5 border-t border-border/50 pt-4">
                                    <Label className="font-semibold text-base">Starter Add-on</Label>
                                    <div className="items-top flex space-x-2 rounded-md border border-border p-3 hover:border-primary/50 transition-colors">
                                        <Checkbox id="starterTokens" {...register('starterTokens')} />
                                        <div className="grid gap-1.5 leading-none">
                                            <label htmlFor="starterTokens" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center">
                                                Get 100 <VsdLogo className="h-4 w-4 mx-1" /> Starter Tokens for $5
                                            </label>
                                            <p className="text-xs text-muted-foreground">
                                                Jumpstart your journey. Use tokens to purchase premium reviews and access advanced features.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="flex-col gap-4">
                                <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                                    Create Account
                                </Button>
                                <p className="text-xs text-muted-foreground">Already have an account? <Link href="/login" className="text-primary hover:underline">Log In</Link></p>
                            </CardFooter>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
