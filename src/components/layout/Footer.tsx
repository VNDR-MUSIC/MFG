
'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

// --- DEVELOPMENT ONLY: DEV LOGIN ---
// IMPORTANT: Replace these with your actual dev account credentials.
// This account MUST exist in your Firebase Authentication.
const ACTUAL_DEV_EMAIL = 'support@vndrmusic.com'; 
const ACTUAL_DEV_PASSWORD = 'Vainn7777!'; 
const PLACEHOLDER_DEV_EMAIL = 'dev@example.com'; 
const PLACEHOLDER_DEV_PASSWORD = 'password123'; 
// --- END DEVELOPMENT ONLY ---

const VSD_LOGO_URL = "https://indiemedia.llc/vsdlogo.jpg";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const { toast } = useToast();

  const handleDevLogin = async () => {
    if (process.env.NODE_ENV !== 'development') {
        toast({ title: "Error", description: "Dev login is only available in development mode.", variant: "destructive" });
        return;
    }
    
    const isUsingPlaceholderCredentials = 
      !ACTUAL_DEV_EMAIL || 
      !ACTUAL_DEV_PASSWORD || 
      ACTUAL_DEV_EMAIL === '' || // Check for empty string
      ACTUAL_DEV_EMAIL.toLowerCase() === PLACEHOLDER_DEV_EMAIL.toLowerCase() || 
      ACTUAL_DEV_PASSWORD === PLACEHOLDER_DEV_PASSWORD;

    if (isUsingPlaceholderCredentials) {
        toast({
            title: "Dev Login Not Configured",
            description: `Please update ACTUAL_DEV_EMAIL (currently: '${ACTUAL_DEV_EMAIL || 'not set'}') and ACTUAL_DEV_PASSWORD in Footer.tsx with your actual Firebase dev account.`,
            variant: "destructive",
            duration: 7000,
        });
        return;
    }
    try {
      await signInWithEmailAndPassword(auth, ACTUAL_DEV_EMAIL, ACTUAL_DEV_PASSWORD);
      toast({ title: "Dev Login Success", description: `Logged in as ${ACTUAL_DEV_EMAIL}.` });
      router.push('/dashboard/artist'); 
    } catch (error: any) {
      toast({
        title: "Dev Login Failed",
        description: `Ensure dev account (${ACTUAL_DEV_EMAIL}) exists and credentials in Footer.tsx are correct. ${error.message}`,
        variant: "destructive",
        duration: 7000,
      });
      console.error("Dev login error:", error);
    }
  };

  return (
    <footer className="bg-background border-t border-border/40 text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Logo />
            <p className="mt-2 text-sm">
              Data-Driven Feedback for Better Music.
            </p>
            <div className="mt-4 flex space-x-4">
              <Link href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-3">
            <div>
              <h6 className="font-headline text-foreground font-semibold mb-3">Product</h6>
              <ul className="space-y-2 text-sm">
                <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="/how-it-works" className="hover:text-primary transition-colors">How It Works</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-headline text-foreground font-semibold mb-3">Company</h6>
              <ul className="space-y-2 text-sm">
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
             <div>
              <h6 className="font-headline text-foreground font-semibold mb-3">Dashboards</h6>
              <ul className="space-y-2 text-sm">
                <li><Link href="/dashboard/artist" className="hover:text-primary transition-colors">Artist Dashboard</Link></li>
                <li><Link href="/dashboard/listener" className="hover:text-primary transition-colors">Listener Dashboard</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 text-center text-sm">
          <div className="mb-4 flex flex-col items-center justify-center space-y-2">
            <Image src={VSD_LOGO_URL} alt="VSD Network Logo" width={32} height={32} className="rounded-full" />
            <p className="text-xs">Powered by: VSD Network</p>
          </div>
          <p>&copy; {currentYear} SongSmith Analytics. All rights reserved.</p>
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-4">
              <button
                onClick={handleDevLogin}
                className="text-xs text-muted-foreground hover:text-primary transition-colors underline"
                title={`Login as ${ACTUAL_DEV_EMAIL} (DEV ONLY - Ensure this account is configured in Footer.tsx and Firebase Auth)`}
              >
                Dev Quick Login
              </button>
              <p className="text-xs text-muted-foreground/70 mt-1">
                (Note: Ensure configured credentials in Footer.tsx match your Firebase dev account.)
              </p>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
