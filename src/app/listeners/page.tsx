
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
