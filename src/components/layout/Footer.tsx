"use client";

import * as React from 'react';
import Link from 'next/link';
import { Music } from 'lucide-react';

export function Footer() {
  const [currentYear, setCurrentYear] = React.useState<number | null>(null);

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border/40 mt-20">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Music className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {currentYear || new Date().getFullYear()} IMG • Independent Media Group
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="https://musicindustry.university" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">
            musicindustry.university
          </Link>
          <Link href="https://indieartist.network" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">
            indieartist.network
          </Link>
        </div>
      </div>
    </footer>
  );
}
