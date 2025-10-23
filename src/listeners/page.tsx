
// This page is intentionally left blank. 
// The content has been moved to /how-it-works/listener
// This file can be deleted in a future step if desired.
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ListenersRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/how-it-works/listener');
  }, [router]);

  return null; // Render nothing while redirecting
}
