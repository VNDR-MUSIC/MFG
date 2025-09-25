
"use client";

import * as React from 'react';
import Link from 'next/link';
import { Phone } from 'lucide-react';

const Logo = () => (
    <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M20 40C31.0457 40 40 31.0457 40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20C0 31.0457 8.9543 40 20 40ZM19.5 29L34 21.5V14.5L19.5 22L5 14.5V21.5L19.5 29Z" fill="url(#paint0_linear_footer)"/>
        <path d="M5 14.5L19.5 7L34 14.5L19.5 22L5 14.5Z" fill="hsl(var(--primary))"/>
        <defs>
            <linearGradient id="paint0_linear_footer" x1="20" y1="14" x2="20" y2="29" gradientUnits="userSpaceOnUse">
                <stop stopColor="hsl(var(--accent))"/>
                <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0.5"/>
            </linearGradient>
        </defs>
    </svg>
)


export function Footer() {
  const [currentYear, setCurrentYear] = React.useState<number | null>(null);

  React.useEffect(() => {
    // Set year on the client to avoid hydration mismatch
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border/40 mt-20">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {currentYear || '...'} IMG • Independent Media Group
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <a href="tel:727-555-5555" className="transition-colors hover:text-primary flex items-center gap-2">
            <Phone className="w-4 h-4" /> (727) 555-5555
          </a>
          <Link href="https://musicindustry.university" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">
            musicindustry.university
          </Link>
          <a href="https://indieartist.network" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">
            indieartist.network
          </a >
        </div>
      </div>
    </footer>
  );
}
