'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, User } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuth } from '@/contexts/auth-context';
import { auth } from '@/lib/firebase/client';
import { signOut } from 'firebase/auth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/membership', label: 'Membership' },
  { href: '/dashboard', label: 'Dashboard' },
];

const allNavLinks = [
  { href: '/', label: 'Home' },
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
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M20 36.6667C29.2048 36.6667 36.6667 29.2048 36.6667 20C36.6667 10.7953 29.2048 3.33334 20 3.33334C10.7953 3.33334 3.33333 10.7953 3.33333 20C3.33333 29.2048 10.7953 36.6667 20 36.6667ZM20 40C31.0457 40 40 31.0457 40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20C0 31.0457 8.9543 40 20 40Z" fill="url(#paint0_radial_1_120)"/>
        <path d="M19.9992 27.5C18.7061 27.5 17.5 26.9692 17.5 25.8333V20.8333H12.5C11.5833 20.8333 11.25 20.0308 11.25 19.1667C11.25 18.3025 11.25 15 11.25 15H28.75C28.75 15 28.75 18.3025 28.75 19.1667C28.75 20.0308 28.4167 20.8333 27.5 20.8333H22.5V25.8333C22.5 26.9692 21.2939 27.5 19.9992 27.5Z" fill="hsl(var(--primary))"/>
        <path d="M28.75 15H31.25V10.8333C31.25 10.8333 25 10 20 10C15 10 8.75 10.8333 8.75 10.8333V15H11.25V12.5C11.25 12.5 15 11.6667 20 11.6667C25 11.6667 28.75 12.5 28.75 12.5V15Z" fill="hsl(var(--primary))"/>
        <defs>
            <radialGradient id="paint0_radial_1_120" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(20 20) rotate(90) scale(20)">
            <stop stopColor="hsl(var(--accent))"/>
            <stop offset="1" stopColor="hsl(var(--accent) / 0.5)"/>
            </radialGradient>
        </defs>
    </svg>
)

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const { user } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const getInitials = (email: string | null | undefined) => {
    if (!email) return '..';
    return email.substring(0, 2).toUpperCase();
  };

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
          <ThemeToggle />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? ''} />
                    <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user.displayName || user.email}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.displayName ? user.email : ''}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
             <Button asChild>
                <Link href="/login">Login</Link>
            </Button>
          )}

          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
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
                  {allNavLinks.map((link) => (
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
                    {user ? (
                        <div className="space-y-2">
                             <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? ''} />
                                    <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">{user.displayName || user.email}</span>
                                    <span className="text-xs text-muted-foreground">{user.displayName ? user.email : ''}</span>
                                </div>
                            </div>
                            <Button onClick={() => { handleLogout(); setSheetOpen(false); }} className="w-full">Logout</Button>
                        </div>
                    ) : (
                        <Button asChild className="w-full">
                            <Link href="/login" onClick={() => setSheetOpen(false)}>Enroll Now</Link>
                        </Button>
                    )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
