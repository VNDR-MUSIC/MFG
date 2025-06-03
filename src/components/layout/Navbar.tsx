'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Music, Users, BarChart, LogIn, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from './Logo';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/how-it-works', label: 'How It Works', icon: Users },
  { href: '/pricing', label: 'Pricing', icon: BarChart },
  { href: '/ai-summary', label: 'AI Summary', icon: Music },
];

const authLinks = [
  { href: '/login', label: 'Login', icon: LogIn },
  { href: '/signup', label: 'Sign Up', icon: UserPlus, primary: true },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);


  const NavLinkItem = ({ href, label, icon: Icon, primary = false, mobile = false }: { href: string; label: string; icon: React.ElementType; primary?: boolean; mobile?: boolean; }) => (
    <Button
      variant={primary && !mobile ? 'default' : 'ghost'}
      asChild
      className={cn(
        "justify-start w-full md:w-auto text-base",
        pathname === href && !primary && "bg-accent text-accent-foreground",
        primary && !mobile && "bg-primary hover:bg-primary/90 text-primary-foreground",
        mobile && primary && "bg-primary hover:bg-primary/90 text-primary-foreground w-full mt-2",
        mobile && !primary && "text-foreground hover:bg-accent/10"
      )}
      onClick={() => setIsMobileMenuOpen(false)}
    >
      <Link href={href} className="flex items-center gap-2">
        <Icon className="h-5 w-5" />
        {label}
      </Link>
    </Button>
  );
  
  if (!isMounted) {
    return null; 
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
          {navLinks.map((link) => (
            <NavLinkItem key={link.href} {...link} />
          ))}
          <div className="w-px h-6 bg-border mx-2"></div>
          {authLinks.map((link) => (
             <NavLinkItem key={link.href} {...link} />
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs bg-background p-6">
              <div className="flex flex-col space-y-4">
                <div className="mb-4">
                  <Logo />
                </div>
                {navLinks.map((link) => (
                  <NavLinkItem key={link.href} {...link} mobile={true} />
                ))}
                <hr className="my-4 border-border" />
                {authLinks.map((link) => (
                  <NavLinkItem key={link.href} {...link} mobile={true}/>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
