
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Lock, User, Sparkles, Headphones, Loader2, ArrowLeft, ArrowRight, Wallet, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile, type User as FirebaseUser } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { AnimatePresence, motion } from 'framer-motion';

const genres = ["Pop", "Rock", "Hip Hop", "Electronic", "R&B", "Country", "Jazz", "Classical", "Folk", "Metal", "Indie", "Alternative"];

const MAX_STEPS = 4;

const applicationSchema = z.object({
  displayName: z.string().min(2, "Display name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  genres: z.array(z.string()).min(1, "Please select at least one genre."),
  paypalEmail: z.string().email("Please enter a valid PayPal email address.").optional().or(z.literal('')),
  walletAddress: z.string().optional(),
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

export default function ListenerApplicationPage() {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const { register, handleSubmit, formState: { errors }, trigger, control, getValues } = useForm<ApplicationForm>({
        resolver: zodResolver(applicationSchema),
        defaultValues: { genres: [] }
    });

    const handleNext = async () => {
        let fields: (keyof ApplicationForm)[] = [];
        if (step === 1) fields = ['displayName', 'email', 'password'];
        if (step === 2) fields = ['genres'];
        if (step === 3) fields = ['paypalEmail'];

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
                displayName: data.displayName.trim(),
                role: 'listener',
                createdAt: serverTimestamp(),
            }, { merge: true });

            const preferencesDocRef = doc(db, 'userPreferences', user.uid);
            await setDoc(preferencesDocRef, {
                genres: data.genres,
            }, { merge: true });
            
            const paymentDocRef = doc(db, 'userPaymentInfo', user.uid);
             await setDoc(paymentDocRef, {
                paypalEmail: data.paypalEmail,
                walletAddress: data.walletAddress,
            }, { merge: true });

            await updateProfile(user, { displayName: data.displayName.trim() });

            toast({ title: "Application Submitted!", description: "Welcome! Your listener account is ready. We will review your application." });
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
                <Card className="w-full max-w-md bg-card/60 backdrop-blur-xl border-accent/20 shadow-2xl shadow-accent/20">
                    <CardHeader className="text-center">
                        <div className="flex justify-center mb-4">
                            <Headphones className="h-10 w-10 text-accent"/>
                        </div>
                        <CardTitle className="font-headline text-2xl">Listener Application</CardTitle>
                        <CardDescription>Join our curated panel of listeners and get paid for your taste in music.</CardDescription>
                    </CardHeader>
                    
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <CardContent className="min-h-[320px]">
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
                                            <div className="space-y-1.5">
                                                <Label htmlFor="displayName">Display Name</Label>
                                                <Input {...register('displayName')} id="displayName" placeholder="Your public name or alias" />
                                                {errors.displayName && <p className="text-xs text-destructive">{errors.displayName.message}</p>}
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
                                            <Label className="text-base font-semibold">Your Favorite Genres</Label>
                                            <p className="text-sm text-muted-foreground">Select at least one. This helps us send you music you'll love.</p>
                                            <Controller
                                                name="genres"
                                                control={control}
                                                render={({ field }) => (
                                                     <div className="grid grid-cols-2 gap-3">
                                                        {genres.map((genre) => (
                                                            <div key={genre} className="flex items-center space-x-2">
                                                                <Checkbox
                                                                    id={genre}
                                                                    checked={field.value.includes(genre)}
                                                                    onCheckedChange={(checked) => {
                                                                        const newValue = checked
                                                                            ? [...field.value, genre]
                                                                            : field.value.filter((g) => g !== genre);
                                                                        field.onChange(newValue);
                                                                    }}
                                                                />
                                                                <Label htmlFor={genre} className="cursor-pointer">{genre}</Label>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            />
                                             {errors.genres && <p className="text-xs text-destructive">{errors.genres.message}</p>}
                                        </div>
                                    )}
                                     {step === 3 && (
                                        <div className="space-y-4">
                                            <Label className="text-base font-semibold">Payment Information</Label>
                                             <p className="text-sm text-muted-foreground">How would you like to receive rewards? (You can change this later).</p>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="paypalEmail">PayPal Email</Label>
                                                <Input {...register('paypalEmail')} id="paypalEmail" placeholder="your.paypal@example.com" />
                                                {errors.paypalEmail && <p className="text-xs text-destructive">{errors.paypalEmail.message}</p>}
                                            </div>
                                             <div className="space-y-1.5">
                                                <Label htmlFor="walletAddress">Crypto Wallet Address (e.g., ETH, optional)</Label>
                                                <Input {...register('walletAddress')} id="walletAddress" placeholder="0x..." />
                                            </div>
                                        </div>
                                    )}
                                    {step === 4 && (
                                         <div className="text-center space-y-4 py-8">
                                            <CheckCircle className="h-16 w-16 text-green-500 mx-auto animate-pulse-slow"/>
                                            <h3 className="font-headline text-xl text-foreground">Application Submitted!</h3>
                                            <p className="text-muted-foreground text-sm">Thank you for applying. We're excited to have you. You'll be redirected to your dashboard shortly.</p>
                                             <Button asChild className="w-full mt-4"><Link href="/dashboard/listener">Go to Dashboard</Link></Button>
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
                            <p className="text-xs text-muted-foreground">Already have an account? <Link href="/login" className="text-accent hover:underline">Log In</Link></p>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </div>
    );
}
