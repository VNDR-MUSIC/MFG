
'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { MIUPromo } from './MIUPromo';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';

const IMG_LOGO_URL = "https://i.ibb.co/3wpP3F4/logo-full-256x.png";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { userRole } = useAuth();

  return (
    <footer className="bg-black border-t border-border/40 text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="inline-block" aria-label="MusicFocus.Group Home">
                <div className="relative h-12 w-48">
                   {/* Main logo will be the VSD one now */}
                </div>
            </Link>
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
                <li><Link href="/why-us" className="hover:text-primary transition-colors">Why Us?</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-headline text-foreground font-semibold mb-3">Company</h6>
              <ul className="space-y-2 text-sm">
                <li><Link href="/listeners" className="hover:text-primary transition-colors">For Listeners</Link></li>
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
                {userRole === 'admin' && (
                  <li><Link href="/dashboard/admin" className="hover:text-primary transition-colors">Admin Dashboard</Link></li>
                )}
                 <li><Link href="/podcast" className="hover:text-primary transition-colors">Podcast</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 text-center text-sm">
            <div className="flex justify-between items-center">
                <p>&copy; {currentYear} MusicFocus.Group. All rights reserved.</p>
                <MIUPromo />
            </div>
            <div className="mt-6 flex justify-center items-center gap-2">
                <span className="text-xs">an</span>
                <a href="https://indieMedia.llc" target="_blank" rel="noopener noreferrer" className="relative h-8 w-32 opacity-70 hover:opacity-100 transition-opacity">
                    <Image
                        src={IMG_LOGO_URL}
                        alt="Independent Media Group Logo"
                        fill
                        className="object-contain"
                        sizes="128px"
                    />
                </a>
                <span className="text-xs">company</span>
            </div>
        </div>
      </div>
    </footer>
  );
}
