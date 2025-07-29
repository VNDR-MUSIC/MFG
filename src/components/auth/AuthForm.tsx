
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Lock, Eye, EyeOff, Loader2, User, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { auth, db } from '@/lib/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile, 
  type UserCredential,
  type User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface AuthFormProps {
  mode: 'login' | 'signup';
}

export function AuthForm({ mode }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState<null | 'google' | 'apple'>(null);
  const router = useRouter();
  const { toast } = useToast();

  // Robust function to create user document in Firestore
  const handleUserCreationInFirestore = async (user: FirebaseUser, providedDisplayName?: string) => {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    // Create document only if it doesn't exist to prevent overwriting roles or other data
    if (!userSnap.exists()) { 
      const newDisplayName = providedDisplayName?.trim() || user.displayName || user.email?.split('@')[0] || 'Anonymous User';
      try {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: newDisplayName,
          createdAt: serverTimestamp(),
          role: 'neutral', // Default role for all new users
          bio: '',
          profilePictureUrl: user.photoURL || '',
          spotifyLink: '',
          appleMusicLink: '',
          twitterLink: '',
          instagramLink: '',
        }, { merge: true }); // Use merge:true as a safeguard
      } catch (error) {
         console.error("Firestore user creation failed: ", error);
         toast({ title: "Account setup failed", description: "Could not create user profile in database.", variant: "destructive" });
         // Throw error to be caught by calling function
         throw new Error("Could not create user profile.");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (mode === 'signup') {
      if (password !== confirmPassword) {
        toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
        setIsLoading(false);
        return;
      }
      if (password.length < 6) {
        toast({ title: "Error", description: "Password must be at least 6 characters long.", variant: "destructive" });
        setIsLoading(false);
        return;
      }
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: displayName.trim() });
        await handleUserCreationInFirestore(userCredential.user, displayName);
        
        toast({ title: "Success", description: "Account created successfully!" });
        router.push('/dashboard/neutral');
      } catch (error: any) {
        toast({ title: "Signup Failed", description: error.message, variant: "destructive" });
      }
    } else { // Login mode
      try {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Success", description: "Logged in successfully!" });
        router.push('/dashboard/neutral');
      } catch (error: any)
      {
        toast({ title: "Login Failed", description: error.message, variant: "destructive" });
      }
    }
    setIsLoading(false);
  };
  
  const handleGoogleSignIn = async () => {
    setIsSocialLoading('google');
    const provider = new GoogleAuthProvider();
    try {
      const userCredential = await signInWithPopup(auth, provider);
      await handleUserCreationInFirestore(userCredential.user);
      toast({ title: "Success", description: "Signed in with Google successfully!" });
      router.push('/dashboard/neutral');
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);
      toast({ title: "Google Sign-In Failed", description: "Could not sign in with Google. Please try again or use another method.", variant: "destructive" });
    }
    setIsSocialLoading(null);
  };

  const handleAppleSignIn = () => {
    setIsSocialLoading('apple');
    console.log('Apple Sign-In not yet implemented');
    toast({ title: "Coming Soon", description: "Apple Sign-In will be available in a future update.", variant: "default" });
    setTimeout(() => setIsSocialLoading(null), 1000);
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-gradient-to-br from-background via-card to-background border-primary/20 shadow-2xl shadow-primary/20">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
            <Sparkles className="h-10 w-10 text-primary animate-pulse"/>
        </div>
        <CardTitle className="font-headline text-2xl bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent">
          {mode === 'login' ? 'Unlock Your Dashboard' : 'Start Your Journey'}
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
            <Button variant="outline" className="w-full text-sm py-3 transition-transform hover:scale-105" onClick={handleAppleSignIn} disabled={!!isSocialLoading}>
                {isSocialLoading === 'apple' && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="apple" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg>
                Continue with Apple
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

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div className="space-y-1.5">
              <Label htmlFor="displayName">Display Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="displayName"
                  type="text"
                  placeholder="Your Artist or Full Name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="pl-9 focus:shadow-lg focus:shadow-primary/30 transition-shadow"
                  disabled={isLoading || !!isSocialLoading}
                />
              </div>
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-9 focus:shadow-lg focus:shadow-primary/30 transition-shadow"
                disabled={isLoading || !!isSocialLoading}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="pl-9 pr-9 focus:shadow-lg focus:shadow-primary/30 transition-shadow"
                disabled={isLoading || !!isSocialLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading || !!isSocialLoading}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          {mode === 'signup' && (
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="pl-9 pr-9 focus:shadow-lg focus:shadow-primary/30 transition-shadow"
                  disabled={isLoading || !!isSocialLoading}
                />
                 <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={isLoading || !!isSocialLoading}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          )}
          <Button type="submit" className="w-full text-base py-3 transition-transform hover:scale-105" disabled={isLoading || !!isSocialLoading}>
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
