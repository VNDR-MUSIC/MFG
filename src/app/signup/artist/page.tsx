
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page now redirects to the new, more comprehensive application form.
export default function ArtistSignupRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/apply/artist');
  }, [router]);

  return null; // Render nothing while redirecting
}
