
"use client";

import * as React from 'react';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import Image from 'next/image';
import { useUser } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const Logo = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M20 40C31.0457 40 40 31.0457 40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20C0 31.0457 8.9543 40 20 40ZM19.5 29L34 21.5V14.5L19.5 22L5 14.5V21.5L19.5 29Z" fill="url(#paint0_linear_footer)"/>
        <path d="M5 14.5L19.5 7L34 14.5L19.5 22L5 14.5Z" fill="hsl(var(--primary))"/>
        <defs>
            <linearGradient id="paint0_linear_footer" x1="20" y1="14" x2="20" y2="29" gradientUnits="userSpaceOnUse">
                <stop stopColor="hsl(var(--accent))"/>
                <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0.5"/>
            </linearGradient>
        </defs>
    </svg>
);

const footerLinks = {
  university: [
    { href: '/roadmap', label: 'Roadmap' },
    { href: '/syllabus', label: 'Syllabus' },
    { href: '/curriculum', label: 'Curriculum' },
    { href: '/faculty', label: 'Faculty' },
    { href: '/membership', label: 'Membership' },
    { href: '/diploma', label: 'Credentials' },
  ],
  tools: [
    { href: '/tools/contract-analyzer', label: 'Contract Analyzer' },
    { href: '/tools/social-media-analyzer', label: 'Social Media Analyzer' },
    { href: '/tools/api-bridge', label: 'API Bridge' },
  ],
  legal: [
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
  ],
};

export function Footer() {
  const [currentYear, setCurrentYear] = React.useState<number | null>(null);
  const { user } = useUser();

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  
  const getInitials = (email: string | null | undefined) => {
    if (!email) return '..';
    return email.substring(0, 2).toUpperCase();
  };
  
  const userName = user?.displayName || user?.email?.split('@')[0];

  return (
    <footer className="border-t border-border/40 mt-20 bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Logo />
              <span className="font-bold font-headline text-lg">
                Music Industry University
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Arming independent artists with the knowledge and tools to conquer the music industry.
            </p>
             <a href="tel:727-555-5555" className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                <Phone className="w-4 h-4" /> (727) 555-5555
            </a>
          </div>

          <div>
            <h4 className="font-headline font-semibold mb-3">University</h4>
            <ul className="space-y-2">
              {footerLinks.university.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-headline font-semibold mb-3">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.tools.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-headline font-semibold">Student Portal</h4>
             {user ? (
                <Link href="/dashboard" className="flex items-center gap-3 group">
                    <Avatar className="h-10 w-10 border-2 border-transparent group-hover:border-primary transition-colors">
                        <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? ''} />
                        <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{userName}</span>
                        <span className="text-xs text-muted-foreground">Go to Dashboard</span>
                    </div>
                </Link>
            ) : (
                <Button asChild>
                    <Link href="/login">Login / Apply <ArrowRight /></Link>
                </Button>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground text-center sm:text-left flex items-center gap-2">
            <span>&copy; {currentYear || '...'} Music Industry University. A subsidiary of</span>
            <a href="https://indiemdia.llc" target="_blank" rel="noopener noreferrer" className="inline-block opacity-80 hover:opacity-100 transition-opacity">
                <Image src="https://i.ibb.co/3wpP3F4/logo-full-256x.png" alt="Independent Media Group Logo" width={100} height={25} unoptimized/>
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
             {footerLinks.legal.map(link => (
                <Link key={link.label} href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
