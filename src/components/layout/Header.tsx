
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, User, Shield, Award, Phone } from 'lucide-react';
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
import { ADMIN_EMAILS } from '@/lib/admins';
import Image from 'next/image';


const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/syllabus', label: 'Syllabus' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/membership', label: 'Membership' },
];

const allNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/syllabus', label: 'Syllabus' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/dashboard/notes', label: 'My Notes' },
  { href: '/mentorship', label: 'Mentorship' },
  { href: '/membership', label: 'Membership' },
  { href: '/tools/social-media-analyzer', label: 'Social Analyzer' },
  { href: '/tools/contract-analyzer', label: 'Contract Analyzer' },
  { href: '/tools/api-bridge', label: 'API Bridge' },
];

const Logo = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M20 40C31.0457 40 40 31.0457 40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20C0 31.0457 8.9543 40 20 40ZM19.5 29L34 21.5V14.5L19.5 22L5 14.5V21.5L19.5 29Z" fill="url(#paint0_linear_1_2)"/>
        <path d="M5 14.5L19.5 7L34 14.5L19.5 22L5 14.5Z" fill="hsl(var(--primary))"/>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="20" y1="14" x2="20" y2="29" gradientUnits="userSpaceOnUse">
                <stop stopColor="hsl(var(--accent))"/>
                <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0.5"/>
            </linearGradient>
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

  const isUserAdmin = user && ADMIN_EMAILS.includes(user.email || '');
  const userName = user?.displayName || user?.email?.split('@')[0];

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
             {user && (
                <Link
                    href="/dashboard"
                    className={cn(
                    'transition-colors hover:text-foreground/80',
                    pathname.startsWith('/dashboard') || pathname.startsWith('/tools') ? 'text-foreground' : 'text-foreground/60'
                    )}
                >
                    Dashboard
                </Link>
            )}
            {user && isUserAdmin && (
                <Link
                    href="/admin"
                    className={cn(
                    'transition-colors hover:text-foreground/80',
                    pathname.startsWith('/admin') ? 'text-foreground' : 'text-foreground/60'
                    )}
                >
                    Admin
                </Link>
            )}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
           <Button variant="ghost" className="hidden lg:flex items-center gap-2" asChild>
            <a href="tel:727-555-5555">
                <Phone className="h-4 w-4 text-primary"/>
                <span className="text-sm font-medium">(727) 555-5555</span>
            </a>
           </Button>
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
                      {userName}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.displayName ? user.email : ''}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/dashboard/achievements')}>
                  <Award className="mr-2 h-4 w-4" />
                  <span>My Achievements</span>
                </DropdownMenuItem>
                {isUserAdmin && (
                  <DropdownMenuItem onClick={() => router.push('/admin')}>
                    <Shield className="mr-2 h-4 w-4" />
                    <span>Admin Panel</span>
                  </DropdownMenuItem>
                )}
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
            <SheetContent side="right" className="w-[350px] sm:w-[450px] p-0 overflow-hidden">
                <SheetTitle className="hidden">Navigation Menu</SheetTitle>
                <div className="absolute inset-0 z-0">
                    <iframe 
                        src='https://player.viloud.tv/embed/channel/2968a991e17f1c819af7785fa4ee6654?autoplay=1&volume=0&controls=0&title=0&share=0&open_playlist=0&random=0' 
                        className="absolute top-1/2 left-1/2 w-[177.78vh] min-w-full h-full min-h-[56.25vw] -translate-x-1/2 -translate-y-1/2"
                        frameBorder='0' 
                        allow='autoplay' 
                        allowFullScreen>
                    </iframe>
                </div>
                <div className="absolute inset-0 bg-black/60 z-10" />

              <div className="relative z-20 flex flex-col h-full p-6 text-white overflow-y-auto">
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
                           pathname === link.href ? 'text-primary font-semibold' : 'text-white/80'
                        )}
                        onClick={() => setSheetOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                  {isUserAdmin && (
                     <SheetClose asChild>
                      <Link
                        href='/admin'
                        className={cn(
                          'text-lg transition-colors hover:text-primary',
                           pathname.startsWith('/admin') ? 'text-primary font-semibold' : 'text-white/80'
                        )}
                        onClick={() => setSheetOpen(false)}
                      >
                        Admin Panel
                      </Link>
                    </SheetClose>
                  )}
                </div>

                <div className="mt-auto pt-6 space-y-6">
                    <div>
                        <img src="https://i.ibb.co/FqwXfkL9/Screenshot-20250914-224236-Facebook.jpg" alt="IVTV Logo" className="w-24 h-auto" />
                        <p className="text-xs text-white/70 mt-2">
                            Live feed from IVTV, part of the IMG Network. <Link href="#" className="underline hover:text-primary">Learn more</Link>.
                        </p>
                    </div>

                    {user ? (
                        <div className="space-y-2">
                             <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? ''} />
                                    <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">{userName}</span>
                                    <span className="text-xs text-white/70">{user.displayName ? user.email : ''}</span>
                                </div>
                            </div>
                            <Button variant="outline" onClick={() => { handleLogout(); setSheetOpen(false); }} className="w-full bg-transparent text-white border-white/50 hover:bg-white/10 hover:text-white">Logout</Button>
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

    