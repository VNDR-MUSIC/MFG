
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Music, Users, BarChart, LogIn, UserPlus, LogOut, LayoutDashboard, Home, Podcast, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from './Logo';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const baseNavLinks = [
  { href: '/how-it-works', label: 'How It Works', icon: Users },
  { href: '/pricing', label: 'Pricing', icon: BarChart },
  { href: '/podcast', label: 'Podcast', icon: Podcast },
  { href: '/ai-summary', label: 'AI Summary', icon: Sparkles },
];

const LoggedOutLinks = ({ mobile }: { mobile?: boolean }) => (
  <>
    <NavLinkItem href="/login" label="Login" icon={LogIn} mobile={mobile} />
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
  return (
    <Button
      variant={primary && !mobile ? 'default' : 'ghost'}
      asChild
      className={cn(
        "justify-start w-full md:w-auto text-sm", 
        pathname === href && !primary && "bg-accent text-accent-foreground",
        primary && !mobile && "bg-primary hover:bg-primary/90 text-primary-foreground",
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
        <div className="container mx-auto flex h-12 items-center justify-between px-4 sm:px-6 lg:px-8"> {/* Reduced height to h-12 */}
          <Logo />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-12 items-center justify-between px-4 sm:px-6 lg:px-8"> {/* Reduced height to h-12 */}
        <Logo />
        <nav className="hidden md:flex items-center space-x-1"> {/* Reduced space-x */}
          {baseNavLinks.map((link) => (
            <NavLinkItem key={link.href} {...link} onClick={() => setIsMobileMenuOpen(false)} />
          ))}
          <div className="w-px h-5 bg-border mx-1"></div>
          {currentUser ? <LoggedInLinks handleLogout={handleLogout} userRole={userRole} /> : <LoggedOutLinks />}
          <div className="ml-2">
            <ConnectButton 
              accountStatus={{smallScreen: 'avatar', largeScreen: 'full'}}
              showBalance={{smallScreen: false, largeScreen: true}}
              chainStatus={{smallScreen: 'icon', largeScreen: 'full'}}
            />
          </div>
        </nav>
        <div className="md:hidden flex items-center gap-2">
          <ConnectButton 
            accountStatus="avatar"
            showBalance={false}
            chainStatus="icon"
          />
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />} {/* Reduced icon size */}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs bg-background p-4"> {/* Reduced p-6 to p-4 */}
              <SheetHeader className="sr-only">
                  <SheetTitle>Mobile Menu</SheetTitle>
                  <SheetDescription>Navigation links for SongSmith Analytics.</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col space-y-2"> {/* Reduced space-y-3 to space-y-2 */}
                <div className="mb-3"> {/* Reduced mb-4 to mb-3 */}
                  <Logo />
                </div>
                {baseNavLinks.map((link) => (
                  <NavLinkItem key={link.href} {...link} mobile={true} onClick={() => setIsMobileMenuOpen(false)} />
                ))}
                <hr className="my-2 border-border" /> {/* Reduced my-3 to my-2 */}
                {currentUser ? <LoggedInLinks handleLogout={handleLogout} mobile={true} userRole={userRole} /> : <LoggedOutLinks mobile={true} />}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
