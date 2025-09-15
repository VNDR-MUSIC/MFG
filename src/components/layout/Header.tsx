'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';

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

const Logo = () => (
    <svg width="40" height="40" viewBox="0 0 179 179" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40.0632 63.8561L89.5 34L138.937 63.8561L89.5 93.7121L40.0632 63.8561Z" fill="url(#paint0_linear_1_2)"/>
        <path d="M45.727 63.784L45.727 101.408C45.727 101.408 55.074 97.436 62.909 94.22C70.744 91.004 89.5 83.564 89.5 83.564L89.5 45.94L45.727 63.784Z" fill="url(#paint1_linear_1_2)"/>
        <path d="M133.273 63.784L133.273 101.408C133.273 101.408 123.926 97.436 116.091 94.22C108.256 91.004 89.5 83.564 89.5 83.564L89.5 45.94L133.273 63.784Z" fill="url(#paint2_linear_1_2)"/>
        <path d="M37.892 73.18L37.892 79.468L44.18 81.396L44.18 97.18L31.604 93.316L31.604 77.028L37.892 73.18Z" fill="url(#paint3_linear_1_2)"/>
        <path d="M37.892 79.468L37.892 85.756L31.604 87.684L31.604 81.396L37.892 79.468Z" fill="url(#paint4_linear_1_2)"/>
        <path d="M30.081 92.56L30.081 92.56C30.081 95.704 28.525 98.412 26.157 100.008C23.789 101.604 20.893 101.892 18.061 100.8C15.229 99.708 13.069 97.416 12.433 94.632L12.433 94.632C11.533 90.768 13.561 86.844 17.425 85.944C21.289 85.044 25.213 87.072 26.113 90.936L26.695 91.836C26.923 92.412 27.277 92.892 27.757 93.246C28.237 93.6 28.843 93.828 29.449 93.828L29.449 93.828C29.677 93.828 29.881 93.756 30.085 93.612C30.289 93.468 30.433 93.276 30.517 93.036L30.517 93.036C30.601 92.856 30.601 92.676 30.517 92.496C30.433 92.316 30.349 92.136 30.181 92.016L30.085 92.016" fill="url(#paint5_linear_1_2)"/>
        <path d="M129.5 111.59L129.5 144.5L120.35 144.5L120.35 111.59L129.5 111.59Z" fill="#E80081"/>
        <path d="M110.875 119.29L110.875 144.5L101.725 144.5L101.725 119.29L110.875 119.29Z" fill="#E80081"/>
        <path d="M92.25 107.76L92.25 144.5L83.1 144.5L83.1 107.76L92.25 107.76Z" fill="#E80081"/>
        <path d="M73.625 119.29L73.625 144.5L64.475 144.5L64.475 119.29L73.625 119.29Z" fill="#E80081"/>
        <path d="M55 111.59L55 144.5L45.85 144.5L45.85 111.59L55 111.59Z" fill="#E80081"/>
        <path d="M90.395 105.74L90.395 107.24C85.535 107.24 81.695 111.08 81.695 115.94L81.695 125.72C81.695 127.35 80.975 128.84 79.735 129.9L79.735 129.9C74.695 134.1 68.165 136.22 61.46 135.92L61.46 135.92C59.645 135.81 57.92 135.41 56.345 134.75L56.345 134.75" fill="#FF008A"/>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="89.5" y1="34" x2="89.5" y2="93.7121" gradientUnits="userSpaceOnUse">
                <stop stop-color="#2D2D2D"/>
                <stop offset="1" stop-color="#141414"/>
            </linearGradient>
            <linearGradient id="paint1_linear_1_2" x1="67.6135" y1="45.94" x2="67.6135" y2="101.408" gradientUnits="userSpaceOnUse">
                <stop stop-color="#212121"/>
                <stop offset="1" stop-color="#141414"/>
            </linearGradient>
            <linearGradient id="paint2_linear_1_2" x1="111.386" y1="45.94" x2="111.386" y2="101.408" gradientUnits="userSpaceOnUse">
                <stop stop-color="#212121"/>
                <stop offset="1" stop-color="#141414"/>
            </linearGradient>
            <linearGradient id="paint3_linear_1_2" x1="31.604" y1="85.174" x2="44.18" y2="85.174" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F2A23A"/>
                <stop offset="1" stop-color="#F5B43C"/>
            </linearGradient>
            <linearGradient id="paint4_linear_1_2" x1="31.604" y1="83.57" x2="37.892" y2="83.57" gradientUnits="userSpaceOnUse">
                <stop stop-color="#E28D38"/>
                <stop offset="1" stop-color="#E59939"/>
            </linearGradient>
            <linearGradient id="paint5_linear_1_2" x1="21.301" y1="85.08" x2="21.301" y2="101.892" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F5B53C"/>
                <stop offset="1" stop-color="#F2A33A"/>
            </linearGradient>
        </defs>
    </svg>
)

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
            <span className="font-bold font-headline sm:inline-block">
              Music Industry University
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between pb-6">
                    <Link href="/" className="flex items-center space-x-2" onClick={() => setSheetOpen(false)}>
                        <Logo />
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
