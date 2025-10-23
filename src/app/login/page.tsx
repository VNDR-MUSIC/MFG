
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
import { Mail, Lock, Sparkles, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

const LoginVideo = () => (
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

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: z.infer<typeof loginSchema>) => {
        setIsLoading(true);
        try {
            await signInWithEmailAndPassword(auth, data.email, data.password);
            toast({ title: "Success", description: "Logged in successfully!" });
            router.push('/dashboard/neutral'); // Redirect to neutral and let AuthContext handle role-based redirect
        } catch (error: any) {
            toast({ title: "Login Failed", description: "Invalid email or password.", variant: "destructive" });
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-transparent">
            <LoginVideo />
            <div className="w-full grid grid-cols-1 md:grid-cols-2">
                <div className="hidden md:block"></div>
                <div className="flex items-center justify-center p-4">
                    <Card className="w-full max-w-md bg-card/30 backdrop-blur-xl border-border/20 shadow-2xl shadow-black/30">
                        <CardHeader className="text-center">
                            <div className="flex justify-center mb-4">
                                <Sparkles className="h-10 w-10 text-primary animate-pulse-slow"/>
                            </div>
                            <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
                            <CardDescription>Log in to access your dashboard and continue shaping the future of music.</CardDescription>
                        </CardHeader>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <CardContent className="space-y-4">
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
                            </CardContent>
                            <CardFooter className="flex-col gap-4">
                                <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading ? <Loader2 className="animate-spin mr-2" /> : null}
                                    Log In
                                </Button>
                                <p className="text-xs text-muted-foreground">Don't have an account? <Link href="/signup" className="text-primary hover:underline">Sign Up</Link></p>
                            </CardFooter>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
