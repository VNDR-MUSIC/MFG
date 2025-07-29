
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Music, Users, BarChart, LogIn, UserPlus, LogOut, LayoutDashboard, Home, Podcast, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from './Logo';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Image from 'next/image';

const LOGO_URL = "https://i.ibb.co/tPDWyjWd/Screenshot-2025-07-25-at-10-01-10-AM.png";

const LoggedOutLinks = ({ mobile }: { mobile?: boolean }) => (
  <>
     <Button
      variant={mobile ? 'ghost' : 'ghost'}
      asChild
      className={cn("justify-start w-full md:w-auto text-sm", mobile && "text-foreground hover:bg-accent/10")}
    >
      <Link href="/login" className="flex items-center gap-2">
        <LogIn className="h-4 w-4" />
        Login
      </Link>
    </Button>
    <NavLinkItem href="/signup" label="Sign Up" icon={UserPlus} primary mobile={mobile} />
  </>
);

const LoggedInLinks = ({ handleLogout, mobile, userRole }: { handleLogout: () => void; mobile?: boolean; userRole: string | null }) => {
  let dashboardHref = '/dashboard/neutral'; // Default for neutral or unknown role
  if (userRole === 'artist') {
    dashboardHref = '/dashboard/artist';
  } else if (userRole === 'listener') {
    dashboardHref = '/dashboard/listener';
  }

  return (
    <>
      <NavLinkItem href={dashboardHref} label="Dashboard" icon={LayoutDashboard} mobile={mobile} />
      <Button
        variant={mobile ? 'ghost' : 'ghost'}
        onClick={handleLogout}
        className={cn(
          "justify-start w-full md:w-auto text-sm",
          mobile && "text-foreground hover:bg-accent/10"
        )}
      >
        <LogOut className="mr-2 h-4 w-4" />
        Logout
      </Button>
    </>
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
    { href: '/pricing', label: 'Pricing', icon: BarChart },
  ];
  
  const allNavLinks = currentUser ? [
      ...baseNavLinks,
      { href: '/ai-summary', label: 'Feedback Analysis', icon: BarChart2 }
  ] : baseNavLinks;


  useEffect(() => {
    setIsMounted(true);
  }, []);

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
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-28 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-28 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="md:w-64">
           <Logo />
        </div>
        <nav className="hidden md:flex items-center space-x-1">
          {allNavLinks.map((link) => (
            <NavLinkItem key={link.href} {...link} onClick={() => setIsMobileMenuOpen(false)} />
          ))}
          <div className="w-px h-5 bg-border mx-1"></div>
          {currentUser ? <LoggedInLinks handleLogout={handleLogout} userRole={userRole} /> : <LoggedOutLinks />}
        </nav>
        <div className="flex items-center gap-2">
            <div className="hidden md:block">
                <ConnectButton 
                  accountStatus={{smallScreen: 'avatar', largeScreen: 'full'}}
                  showBalance={{smallScreen: false, largeScreen: true}}
                  chainStatus={{smallScreen: 'icon', largeScreen: 'full'}}
                />
            </div>
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs bg-background p-0">
                     <div className="relative h-full w-full">
                        <Image
                            src={LOGO_URL}
                            alt="Songsmith Analytics Logo Background"
                            layout="fill"
                            objectFit="cover"
                            className="opacity-10 z-0"
                        />
                        <div className="absolute inset-0 bg-background/80 z-10 p-4 flex flex-col">
                            <SheetHeader className="mb-4 text-left">
                                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                                <SheetDescription className="sr-only">Navigation links for SongSmith Analytics.</SheetDescription>
                                <Logo />
                            </SheetHeader>
                            <div className="flex flex-col space-y-2 flex-grow">
                                {allNavLinks.map((link) => (
                                <NavLinkItem key={link.href} {...link} mobile={true} onClick={() => setIsMobileMenuOpen(false)} />
                                ))}
                                <hr className="my-2 border-border" />
                                {currentUser ? <LoggedInLinks handleLogout={handleLogout} mobile={true} userRole={userRole} /> : <LoggedOutLinks mobile={true} />}
                            </div>
                            <div className="mt-auto pt-4 border-t border-border/20">
                               <ConnectButton 
                                  accountStatus="full"
                                  showBalance={true}
                                  chainStatus="full"
                                />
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
