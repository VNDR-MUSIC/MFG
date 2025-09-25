"use client";

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function PageTransition() {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // We don't run the animation on the initial page load
    const hasLoadedOnce = sessionStorage.getItem('hasLoadedOnce');

    if (hasLoadedOnce) {
        setIsTransitioning(true);
        document.body.classList.add('page-transition');

        const timer = setTimeout(() => {
            document.body.classList.remove('page-transition');
            setIsTransitioning(false);
        }, 1200); // Must match the animation duration in globals.css

        return () => clearTimeout(timer);
    } else {
        sessionStorage.setItem('hasLoadedOnce', 'true');
    }
  }, [pathname]);

  return null; // This component doesn't render anything itself
}
