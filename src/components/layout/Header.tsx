'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Music, Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet";
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/landing-b', label: 'Home (Alt)' },
  { href: '/syllabus', label: 'Syllabus' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/dashboard/notes', label: 'My Notes' },
  { href: '/membership', label: 'Membership' },
  { href: '/tools/social-media-analyzer', label: 'Social Analyzer' },
  { href: '/tools/contract-analyzer', label: 'Contract Analyzer' },
  { href: '/tools/api-bridge', label: 'API Bridge' },
];

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Music className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              Music Industry University
            </span>
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors hover:text-foreground/80',
                  pathname === link.href ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/membership">Enroll Now</Link>
          </Button>
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between pb-6">
                    <Link href="/" className="flex items-center space-x-2" onClick={() => setSheetOpen(false)}>
                        <Music className="h-6 w-6 text-primary" />
                        <span className="font-bold font-headline">Music Industry University</span>
                    </Link>
                </div>
                <div className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          'text-lg transition-colors hover:text-primary',
                           pathname === link.href ? 'text-primary font-semibold' : 'text-muted-foreground'
                        )}
                        onClick={() => setSheetOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>
                <div className="mt-auto pt-6">
                  <Button asChild className="w-full">
                    <Link href="/membership" onClick={() => setSheetOpen(false)}>Enroll Now</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
