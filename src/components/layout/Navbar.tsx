
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Music, Users, BarChart, UserPlus, LogOut, LayoutDashboard, BarChart2, Headphones, ShieldCheck, ChevronDown, UserCircle, Target, ListMusic, MessageSquare, Mic, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import placeholderImages from "@/app/lib/placeholder-images.json";


const LoggedOutLinks = ({ mobile }: { mobile?: boolean }) => (
  <>
    <Button variant="ghost" asChild className={cn("justify-start w-full md:w-auto text-sm", mobile && "text-foreground hover:bg-accent/10")}>
        <Link href="/login">Login</Link>
    </Button>
    <NavLinkItem href="/signup" label="Get Started" icon={UserPlus} primary mobile={mobile} />
  </>
);

const LoggedInLinks = ({ user, userRole, handleLogout }: { user: any, userRole: string | null, handleLogout: () => void; }) => {
  let dashboardHref = '/dashboard/neutral'; // Default for neutral or unknown role
  if (userRole === 'artist') {
    dashboardHref = '/dashboard/artist';
  } else if (userRole === 'listener') {
    dashboardHref = '/dashboard/listener';
  } else if (userRole === 'admin') {
    dashboardHref = '/dashboard/admin';
  }
  
  const userDisplayName = user.displayName || user.email?.split('@')[0] || 'User';
  const userEmail = user.email;

  return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.photoURL || ''} alt={userDisplayName} />
              <AvatarFallback>{userDisplayName.charAt(0)}</AvatarFallback>
            </Avatar>
          <span className="hidden md:inline">{userDisplayName}</span>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userDisplayName}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {userEmail}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={dashboardHref}><LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard</Link>
        </DropdownMenuItem>
         {userRole === 'admin' && (
           <DropdownMenuItem asChild>
             <Link href="/dashboard/admin"><ShieldCheck className="mr-2 h-4 w-4" />Admin Panel</Link>
           </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const NavLinkItem = ({ href, label, icon: Icon, primary = false, mobile = false, onClick }: { href: string; label: string; icon: React.ElementType; primary?: boolean; mobile?: boolean; onClick?: () => void; }) => {
  const pathname = usePathname();
  const isPrimaryAndNotMobile = primary && !mobile;
  return (
    <Button
      variant={isPrimaryAndNotMobile ? 'default' : 'ghost'}
      asChild
      className={cn(
        "justify-start w-full md:w-auto text-sm", 
        pathname === href && !primary && "bg-accent text-accent-foreground",
        isPrimaryAndNotMobile && "bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30",
        mobile && primary && "bg-primary hover:bg-primary/90 text-primary-foreground w-full mt-2",
        mobile && !primary && "text-foreground hover:bg-accent/10"
      )}
      onClick={onClick}
    >
      <Link href={href} className="flex items-center gap-2">
        <Icon className="h-4 w-4" /> 
        {label}
      </Link>
    </Button>
  );
}

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { currentUser, userRole, logout, loading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const baseNavLinks = [
    { href: '/how-it-works', label: 'How It Works', icon: Users },
    { href: '/why-us', label: 'Why Us?', icon: Target },
    { href: '/pricing', label: 'Pricing', icon: BarChart },
  ];
  
  const artistNavLinks = [
    { href: '/dashboard/artist', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/artist/songs', label: 'My Songs', icon: ListMusic },
    { href: '/dashboard/artist/parties', label: 'My Parties', icon: PartyPopper },
    { href: '/ai-summary', label: 'Feedback Analysis', icon: BarChart2 }
  ];

  const listenerNavLinks = [
    { href: '/dashboard/listener', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/listener/review-queue', label: 'Review Queue', icon: Mic },
    { href: '/dashboard/listener/my-feedback', label: 'My Feedback', icon: MessageSquare }
  ];

  const getNavLinks = () => {
    if (!currentUser) return baseNavLinks;
    if (userRole === 'artist') return artistNavLinks;
    if (userRole === 'listener') return listenerNavLinks;
    return []; // No main nav links for admin/neutral, they use the dropdown
  };

  const allNavLinks = getNavLinks();


  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (userRole === 'admin' && event.shiftKey && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        router.push('/dashboard/admin');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [userRole, router]);

  const handleLogout = async () => {
    setIsMobileMenuOpen(false);
    try {
      await logout();
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
      router.push('/'); 
    } catch (error) {
      toast({ title: "Logout Failed", description: "Could not log out. Please try again.", variant: "destructive" });
    }
  };
  
  if (!isMounted || loading) { 
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-black backdrop-blur supports-[backdrop-filter]:bg-black/60">
        <div className="container mx-auto flex h-28 items-center justify-between px-2 sm:px-6 lg:px-8">
          <div className="flex-1"></div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-black backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="container mx-auto flex h-28 items-center justify-between px-2 sm:px-6 lg:px-8">
        <div className="md:w-64 flex-1 md:flex-initial">
           {/* Logo removed as requested */}
        </div>
        <div className="flex items-center gap-2">
          <nav className="hidden md:flex items-center space-x-1">
            {allNavLinks.map((link) => (
              <NavLinkItem key={link.href} {...link} onClick={() => setIsMobileMenuOpen(false)} />
            ))}
          </nav>
           <div className="hidden md:flex items-center gap-2">
              <div className="w-px h-6 bg-border mx-1"></div>
              {currentUser ? <LoggedInLinks user={currentUser} userRole={userRole} handleLogout={handleLogout} /> : <LoggedOutLinks />}
          </div>
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-xs bg-background/95 p-0 border-l border-border/50">
                   <div className="relative h-full w-full">
                      <Image
                          src={placeholderImages.menuBackground.src}
                          alt={placeholderImages.menuBackground.alt}
                          data-ai-hint={placeholderImages.menuBackground.hint}
                          fill
                          objectFit="cover"
                          className="opacity-10 z-0"
                      />
                      <div className="absolute inset-0 bg-transparent z-10 p-4 flex flex-col">
                          <SheetHeader className="mb-4 text-left">
                              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                              <SheetDescription className="sr-only">Navigation links for MusicFocus.Group.</SheetDescription>
                              {/* No logo here either */}
                          </SheetHeader>
                          <div className="flex flex-col space-y-2 flex-grow">
                              {allNavLinks.map((link) => (
                              <NavLinkItem key={link.href} {...link} mobile={true} onClick={() => setIsMobileMenuOpen(false)} />
                              ))}
                              <hr className="my-2 border-border" />
                               {currentUser ? (
                                  <div className="space-y-2">
                                    <NavLinkItem href={userRole === 'artist' ? '/dashboard/artist' : '/dashboard/listener'} label="Dashboard" icon={LayoutDashboard} mobile={true} onClick={() => setIsMobileMenuOpen(false)}/>
                                    {userRole === 'admin' && <NavLinkItem href="/dashboard/admin" label="Admin" icon={ShieldCheck} mobile={true} onClick={() => setIsMobileMenuOpen(false)}/>}
                                    <Button variant="ghost" onClick={handleLogout} className="justify-start w-full text-foreground hover:bg-accent/10">
                                      <LogOut className="mr-2 h-4 w-4" /> Logout
                                    </Button>
                                  </div>
                                ) : (
                                  <div className="space-y-2">
                                     <Button variant="ghost" asChild className="justify-start w-full text-foreground hover:bg-accent/10">
                                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                                    </Button>
                                    <NavLinkItem href="/signup" label="Get Started" icon={UserPlus} primary mobile={true} onClick={() => setIsMobileMenuOpen(false)}/>
                                  </div>
                                )}
                          </div>
                      </div>
                   </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
