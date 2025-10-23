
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
import { Mail, Lock, User, Sparkles, Music, Loader2, ArrowLeft, ArrowRight, CheckCircle, Info, Library } from 'lucide-react';
import Link from 'next/link';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile, type User as FirebaseUser } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { Textarea } from '@/components/ui/textarea';

const MAX_STEPS = 4;

const applicationSchema = z.object({
  // Step 1
  artistName: z.string().min(2, "Artist/Band name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  
  // Step 2
  bio: z.string().optional(),
  spotifyLink: z.string().url("Please enter a valid URL.").or(z.literal('')).optional(),
  appleMusicLink: z.string().url("Please enter a valid URL.").or(z.literal('')).optional(),

  // Step 3
  ipiNumber: z.string().optional(),
  publisher: z.string().optional(),
  recordLabel: z.string().optional(),
});

type ApplicationForm = z.infer<typeof applicationSchema>;

const SignupVideo = () => (
    <div className="absolute inset-0 w-full h-full">
        <div style={{position: 'relative', width: '100%', height: '100%'}}>
            <iframe 
                src='https://player.viloud.tv/embed/channel/2968a991e17f1c819af7785fa4ee6654?autoplay=1&volume=0&controls=0&title=0&share=0&open_playlist=0&random=0' 
                style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}} 
                frameBorder='0' 
                allow='autoplay' 
                allowFullScreen>
            </iframe>
        </div>
        <div className="absolute inset-0 bg-black/70"></div>
    </div>
);

export default function ArtistApplicationPage() {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const { register, handleSubmit, formState: { errors }, trigger } = useForm<ApplicationForm>({
        resolver: zodResolver(applicationSchema),
    });

    const handleNext = async () => {
        let fields: (keyof ApplicationForm)[] = [];
        if (step === 1) fields = ['artistName', 'email', 'password'];
        if (step === 2) fields = ['bio', 'spotifyLink', 'appleMusicLink'];
        
        const isValid = await trigger(fields);
        if (isValid && step < MAX_STEPS) {
            setStep(s => s + 1);
        }
    };

    const handlePrev = () => {
        if (step > 1) {
            setStep(s => s - 1);
        }
    };

    const onSubmit = async (data: ApplicationForm) => {
        setIsLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            const user = userCredential.user;
            
            const userDocRef = doc(db, 'users', user.uid);
            await setDoc(userDocRef, {
                uid: user.uid,
                email: user.email,
                displayName: data.artistName.trim(),
                role: 'artist',
                createdAt: serverTimestamp(),
                bio: data.bio,
                spotifyLink: data.spotifyLink,
                appleMusicLink: data.appleMusicLink,
                ipiNumber: data.ipiNumber,
                publisher: data.publisher,
                recordLabel: data.recordLabel,
            }, { merge: true });

            await updateProfile(user, { displayName: data.artistName.trim() });

            toast({ title: "Application Submitted!", description: "Welcome! Your artist account is ready." });
            setStep(s => s + 1); // Go to final confirmation step
        } catch (error: any) {
            toast({ title: "Application Failed", description: error.code === 'auth/email-already-in-use' ? 'An account with this email already exists.' : error.message, variant: "destructive" });
        }
        setIsLoading(false);
    };
    
    const StepIndicator = ({ current, total }: { current: number, total: number }) => (
        <div className="flex justify-center gap-2 mb-4">
            {Array.from({ length: total }).map((_, i) => (
                <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i < current ? 'bg-primary w-6' : 'bg-muted w-2'}`}></div>
            ))}
        </div>
    )

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-transparent">
            <SignupVideo />
            <div className="flex items-center justify-center p-4 z-10 w-full">
                <Card className="w-full max-w-md bg-card/60 backdrop-blur-xl border-primary/20 shadow-2xl shadow-primary/20">
                    <CardHeader className="text-center">
                        <div className="flex justify-center mb-4">
                            <Music className="h-10 w-10 text-primary"/>
                        </div>
                        <CardTitle className="font-headline text-2xl">Artist Application</CardTitle>
                        <CardDescription>Join our platform to get data-driven feedback on your music.</CardDescription>
                    </CardHeader>
                    
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <CardContent className="min-h-[350px]">
                            <StepIndicator current={step} total={MAX_STEPS} />
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ x: 30, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -30, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {step === 1 && (
                                        <div className="space-y-4">
                                            <h3 className="font-semibold text-lg text-center mb-4">Step 1: Account Details</h3>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="artistName">Artist/Band Name</Label>
                                                <Input {...register('artistName')} id="artistName" placeholder="Your stage name" />
                                                {errors.artistName && <p className="text-xs text-destructive">{errors.artistName.message}</p>}
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="email">Email</Label>
                                                <Input {...register('email')} id="email" type="email" placeholder="you@example.com" />
                                                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="password">Password</Label>
                                                <Input {...register('password')} id="password" type="password" placeholder="••••••••" />
                                                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
                                            </div>
                                        </div>
                                    )}
                                    {step === 2 && (
                                        <div className="space-y-4">
                                            <h3 className="font-semibold text-lg text-center mb-4">Step 2: Your Profile (Optional)</h3>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="bio">Short Bio</Label>
                                                <Textarea {...register('bio')} id="bio" placeholder="Tell us about yourself and your music..." rows={3}/>
                                            </div>
                                             <div className="space-y-1.5">
                                                <Label htmlFor="spotifyLink">Spotify Link</Label>
                                                <Input {...register('spotifyLink')} id="spotifyLink" placeholder="https://open.spotify.com/artist/..."/>
                                                {errors.spotifyLink && <p className="text-xs text-destructive">{errors.spotifyLink.message}</p>}
                                            </div>
                                             <div className="space-y-1.5">
                                                <Label htmlFor="appleMusicLink">Apple Music Link</Label>
                                                <Input {...register('appleMusicLink')} id="appleMusicLink" placeholder="https://music.apple.com/us/artist/..."/>
                                                {errors.appleMusicLink && <p className="text-xs text-destructive">{errors.appleMusicLink.message}</p>}
                                            </div>
                                        </div>
                                    )}
                                     {step === 3 && (
                                        <div className="space-y-4">
                                             <h3 className="font-semibold text-lg text-center mb-4">Step 3: Professional Info (Optional)</h3>
                                             <p className="text-sm text-muted-foreground text-center -mt-4 mb-6">This helps us provide you with more advanced opportunities in the future.</p>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="ipiNumber">ASCAP/BMI/SESAC IPI Number</Label>
                                                <Input {...register('ipiNumber')} id="ipiNumber" placeholder="e.g., 00123456789" />
                                                {errors.ipiNumber && <p className="text-xs text-destructive">{errors.ipiNumber.message}</p>}
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="publisher">Publisher</Label>
                                                <Input {...register('publisher')} id="publisher" placeholder="e.g., Self-Published, Sony/ATV" />
                                            </div>
                                             <div className="space-y-1.5">
                                                <Label htmlFor="recordLabel">Record Label</Label>
                                                <Input {...register('recordLabel')} id="recordLabel" placeholder="e.g., Independent, Universal Music" />
                                            </div>
                                        </div>
                                    )}
                                    {step === 4 && (
                                         <div className="text-center space-y-4 py-8">
                                            <CheckCircle className="h-16 w-16 text-green-500 mx-auto animate-pulse-slow"/>
                                            <h3 className="font-headline text-xl text-foreground">Application Complete!</h3>
                                            <p className="text-muted-foreground text-sm">Welcome aboard! We're excited to hear your music. You'll be redirected to your dashboard to submit your first track.</p>
                                             <Button asChild className="w-full mt-4"><Link href="/dashboard/artist">Go to Dashboard</Link></Button>
                                         </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </CardContent>

                        <CardFooter className="flex-col gap-4">
                            {step < 4 && (
                                 <div className="flex w-full justify-between gap-4">
                                    <Button type="button" variant="outline" onClick={handlePrev} disabled={step === 1 || isLoading}>
                                        <ArrowLeft className="mr-2 h-4 w-4" /> Back
                                    </Button>
                                    {step < 3 ? (
                                        <Button type="button" variant="secondary" onClick={handleNext} disabled={isLoading}>
                                            Next <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    ) : (
                                         <Button type="submit" variant="secondary" disabled={isLoading}>
                                            {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                                            Submit Application
                                        </Button>
                                    )}
                                </div>
                            )}
                            <p className="text-xs text-muted-foreground">Already have an account? <Link href="/login" className="text-primary hover:underline">Log In</Link></p>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </div>
    );
}
