
import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex flex-col h-screen"> {/* Set a fixed screen height */}
      <Navbar />
      <main className="flex-grow overflow-y-auto container mx-auto px-4 sm:px-6 lg:px-8 py-8"> {/* Make main content scrollable */}
        {children}
      </main>
      <Footer />
    </div>
  );
}
