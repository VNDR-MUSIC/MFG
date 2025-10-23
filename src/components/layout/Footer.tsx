
'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin, Phone, MapPin } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import { Logo } from './Logo';

const IMG_LOGO_URL = "https://i.ibb.co/3wpP3F4/logo-full-256x.png";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { userRole } = useAuth();

  return (
    <footer className="bg-black/50 border-t border-border/40 text-muted-foreground backdrop-blur-sm flex-shrink-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Logo />
            <p className="mt-2 text-sm">
              Data-Driven Feedback for Better Music.
            </p>
            <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-start gap-2">
                    <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>727-777-4316</span>
                </div>
                <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>3110 1st Avenue North, Suite 2M, PMB 1122, St. Petersburg, FL 33704</span>
                </div>
            </div>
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
            <div className="flex justify-center items-center gap-2">
                <span className="text-xs">an</span>
                <a href="https://indiemedia.llc" target="_blank" rel="noopener noreferrer" className="relative h-8 w-32 opacity-70 hover:opacity-100 transition-opacity">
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
             <p className="mt-4">&copy; {currentYear} MusicFocus.Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
