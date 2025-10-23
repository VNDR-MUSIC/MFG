
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Lock, Eye, EyeOff, Loader2, User, Sparkles, Music, Headphones } from 'lucide-react';
import Link from 'next/link';
import { auth, db } from '@/lib/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile, 
  type User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';

interface AuthFormProps {
  mode: 'login' | 'signup';
  initialRole?: 'artist' | 'listener';
}

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

const signupSchema = z.object({
  role: z.enum(['artist', 'listener'], { required_error: "Please select a role." }),
  displayName: z.string().min(2, { message: "Display name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});


export function AuthForm({ mode, initialRole = 'listener' }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState<null | 'google' | 'apple'>(null);
  const router = useRouter();
  const { toast } = useToast();
  
  const currentSchema = mode === 'login' ? loginSchema : signupSchema;
  
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    resolver: zodResolver(currentSchema),
    defaultValues: mode === 'signup' ? {
        role: initialRole,
        displayName: '',
        email: '',
        password: '',
        confirmPassword: ''
    } : {
        email: '',
        password: ''
    }
  });

  const handleUserCreationInFirestore = async (user: FirebaseUser, role: 'artist' | 'listener' | 'neutral', providedDisplayName?: string) => {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) { 
      const newDisplayName = providedDisplayName?.trim() || user.displayName || user.email?.split('@')[0] || 'Anonymous User';
      try {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: newDisplayName,
          createdAt: serverTimestamp(),
          role: role,
          bio: '',
          profilePictureUrl: user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(newDisplayName)}&background=random`,
          spotifyLink: '',
          appleMusicLink: '',
          twitterLink: '',
          instagramLink: '',
        });
        
        // Ensure auth profile is also updated
        if (user.displayName !== newDisplayName || (user.photoURL && !user.photoURL.includes('ui-avatars'))) {
             await updateProfile(user, { 
                displayName: newDisplayName,
                photoURL: user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(newDisplayName)}&background=random`
             });
        }
      } catch (error) {
         console.error("Firestore user creation failed: ", error);
         toast({ title: "Account setup failed", description: "Could not create user profile in database.", variant: "destructive" });
         throw new Error("Could not create user profile.");
      }
    }
  };

  const onSubmit = async (data: any) => {
    setIsLoading(true);

    if (mode === 'signup') {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        await handleUserCreationInFirestore(userCredential.user, data.role, data.displayName);
        
        toast({ title: "Success", description: "Account created successfully!" });
        const dashboardUrl = data.role === 'artist' ? '/dashboard/artist' : '/dashboard/listener';
        router.push(dashboardUrl);
      } catch (error: any) {
        toast({ title: "Signup Failed", description: error.code === 'auth/email-already-in-use' ? 'An account with this email already exists. Please log in.' : error.message, variant: "destructive" });
      }
    } else { // Login mode
      try {
        await signInWithEmailAndPassword(auth, data.email, data.password);
        toast({ title: "Success", description: "Logged in successfully!" });
        router.push('/dashboard/neutral'); // Redirect to neutral and let AuthContext handle role-based redirect
      } catch (error: any) {
        toast({ title: "Login Failed", description: "Invalid email or password.", variant: "destructive" });
      }
    }
    setIsLoading(false);
  };
  
  const handleGoogleSignIn = async () => {
    setIsSocialLoading('google');
    const provider = new GoogleAuthProvider();
    provider.addScope('profile');
    provider.addScope('email');
    try {
      const userCredential = await signInWithPopup(auth, provider);
      // For social sign-ins, we can default to 'listener' or check if user exists
      await handleUserCreationInFirestore(userCredential.user, 'neutral');
      toast({ title: "Success", description: "Signed in with Google successfully!" });
      router.push('/dashboard/neutral');
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);
      toast({ title: "Google Sign-In Failed", description: "Could not sign in with Google. Please try again or use another method.", variant: "destructive" });
    }
    setIsSocialLoading(null);
  };

  return (
    <Card className={cn(
      "w-full max-w-md mx-auto border-primary/20 shadow-2xl shadow-primary/20"
    )}>
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
            <Sparkles className="h-10 w-10 text-primary animate-pulse-slow"/>
        </div>
        <CardTitle className="font-headline text-2xl bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent">
          {mode === 'login' ? 'Unlock Your Dashboard' : 'Join the Movement'}
        </CardTitle>
        <CardDescription className="text-sm">
          {mode === 'login' ? 'Welcome back. Your next hit awaits.' : 'Get the data-driven advantage.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
         <div className="space-y-3">
            <Button variant="outline" className="w-full text-sm py-3 transition-transform hover:scale-105" onClick={handleGoogleSignIn} disabled={!!isSocialLoading}>
                {isSocialLoading === 'google' ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>}
                Continue with Google
            </Button>
        </div>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border/40" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or with Email
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mode === 'signup' && (
            <div className="space-y-3">
                <Label>I am a...</Label>
                <Controller
                    name="role"
                    control={control}
                    render={({ field }) => (
                         <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 gap-4">
                            <div>
                                <RadioGroupItem value="artist" id="artist" className="peer sr-only" />
                                <Label htmlFor="artist" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Music className="mb-3 h-6 w-6" />
                                    Artist
                                </Label>
                            </div>
                             <div>
                                <RadioGroupItem value="listener" id="listener" className="peer sr-only" />
                                <Label htmlFor="listener" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Headphones className="mb-3 h-6 w-6" />
                                    Listener
                                </Label>
                            </div>
                        </RadioGroup>
                    )}
                />
                 {errors.role && <p className="text-xs text-destructive">{errors.role.message}</p>}
            </div>
          )}
          {mode === 'signup' && (
            <div className="space-y-1.5">
              <Label htmlFor="displayName">Display Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input {...register('displayName')} id="displayName" placeholder="Your Artist or Full Name" className="pl-9" disabled={isLoading || !!isSocialLoading} />
              </div>
              {errors.displayName && <p className="text-xs text-destructive">{errors.displayName.message}</p>}
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input {...register('email')} id="email" type="email" placeholder="you@example.com" className="pl-9" disabled={isLoading || !!isSocialLoading} />
            </div>
             {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input {...register('password')} id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-9 pr-9" disabled={isLoading || !!isSocialLoading} />
              <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowPassword(!showPassword)} disabled={isLoading || !!isSocialLoading} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
             {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
          </div>
          {mode === 'signup' && (
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input {...register('confirmPassword')} id="confirmPassword" type={showConfirmPassword ? "text" : "password"} placeholder="••••••••" className="pl-9 pr-9" disabled={isLoading || !!isSocialLoading} />
                 <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowConfirmPassword(!showConfirmPassword)} disabled={isLoading || !!isSocialLoading} aria-label={showConfirmPassword ? "Hide password" : "Show password"}>
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>}
            </div>
          )}
          <Button type="submit" className="w-full text-base py-3" disabled={isLoading || !!isSocialLoading}>
            {isLoading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : null}
            {mode === 'login' ? 'Login with Email' : 'Create Account'}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center">
        {mode === 'login' ? (
          <p className="text-xs text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Button variant="link" asChild className="text-primary p-0 h-auto text-xs" disabled={isLoading || !!isSocialLoading}>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Already have an account?{' '}
            <Button variant="link" asChild className="text-primary p-0 h-auto text-xs" disabled={isLoading || !!isSocialLoading}>
              <Link href="/login">Login</Link>
            </Button>
          </p>
        )}
      </CardFooter>
    </Card>
  );
}

    