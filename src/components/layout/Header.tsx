
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, User, Shield, Award, Phone, Settings, BookOpen } from 'lucide-react';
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
import { useUser } from '@/firebase';
import { signOut, getAuth } from 'firebase/auth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ADMIN_EMAILS } from '@/lib/admins';
import Image from 'next/image';


const mobileNavLinks = [
  { href: '/', label: 'Home', auth: 'any' },
  { href: '/roadmap', label: 'Roadmap', auth: 'any' },
  { href: '/syllabus', label: 'Syllabus', auth: 'any' },
  { href: '/curriculum', label: 'Curriculum', auth: 'any' },
  { href: '/faculty', label: 'Faculty', auth: 'any' },
  { href: '/membership', label: 'Membership', auth: 'any' },
  { href: '/dashboard', label: 'Dashboard', auth: 'user' },
  { href: '/dashboard/notes', label: 'My Notes', auth: 'user' },
  { href: '/dashboard/achievements', label: 'Achievements', auth: 'user' },
  { href: '/mentorship', label: 'Mentorship', auth: 'any' },
  { href: '/admin', label: 'Admin Panel', auth: 'admin' },
];

const userTools = [
  { href: '/tools/social-media-analyzer', label: 'Social Analyzer', auth: 'user' },
  { href: '/tools/contract-analyzer', label: 'Contract Analyzer', auth: 'user' },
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
  const { user } = useUser();
  const auth = getAuth();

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
  
  const getVisibleMobileLinks = () => {
    let allLinks = [...mobileNavLinks];
    if (user) {
        allLinks = [...allLinks, ...userTools];
    }
    
    const visibleLinks = allLinks.filter(link => {
      if (link.auth === 'any') return true;
      if (link.auth === 'user' && user) return true;
      if (link.auth === 'admin' && isUserAdmin) return true;
      return false;
    });

    // Remove duplicates by href
    return visibleLinks.filter((link, index, self) => 
        index === self.findIndex((t) => (t.href === link.href))
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
            <span className="hidden font-bold font-headline sm:inline-block">
              Music Industry University
            </span>
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            <Link href="/roadmap" className={cn("transition-colors hover:text-foreground/80", pathname === "/roadmap" ? "text-foreground" : "text-foreground/60")}>
              Roadmap
            </Link>
            <Link href="/syllabus" className={cn("transition-colors hover:text-foreground/80", pathname === "/syllabus" ? "text-foreground" : "text-foreground/60")}>
              Syllabus
            </Link>
            <Link href="/curriculum" className={cn("transition-colors hover:text-foreground/80", pathname === "/curriculum" ? "text-foreground" : "text-foreground/60")}>
              Curriculum
            </Link>
            <Link href="/faculty" className={cn("transition-colors hover:text-foreground/80", pathname === "/faculty" ? "text-foreground" : "text-foreground/60")}>
              Faculty
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />

          {user && (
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
                <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => router.push('/dashboard')}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => router.push('/dashboard/achievements')}>
                      <Award className="mr-2 h-4 w-4" />
                      <span>My Achievements</span>
                    </DropdownMenuItem>
                     <DropdownMenuItem onClick={() => router.push('/dashboard/settings')}>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Profile Settings</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                {isUserAdmin && (
                    <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => router.push('/admin')}>
                        <Shield className="mr-2 h-4 w-4" />
                        <span>Admin Panel</span>
                    </DropdownMenuItem>
                    </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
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
                  {getVisibleMobileLinks().map((link) => (
                    <SheetClose key={link.href} asChild>
                      <Link
                          href={link.href}
                          className={cn(
                              'text-lg transition-colors hover:text-primary',
                              pathname === link.href ? 'text-primary font-semibold' : 'text-white/80'
                          )}
                          >
                          {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>

                <div className="mt-auto pt-6 space-y-6">
                    <div>
                        <Image width={96} height={96} src="https://i.ibb.co/FqwXfkL9/Screenshot-20250914-224236-Facebook.jpg" alt="IVTV Logo" className="w-24 h-auto" unoptimized/>
                        <p className="text-xs text-white/70 mt-2">
                            Live feed from IVTV, part of the IMG Network. <Link href="https://indiemdia.llc" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Learn more</Link>.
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
                       <SheetClose asChild>
                         <Button asChild className="w-full">
                            <Link href="/login">Enroll Now</Link>
                        </Button>
                       </SheetClose>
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
