
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { AuthForm } from "@/components/auth/AuthForm";
import { useSearchParams } from 'next/navigation';
import { Suspense } from "react";

function SignupContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') === 'artist' ? 'artist' : 'listener';

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <AuthForm mode="signup" initialRole={role} />
    </div>
  );
}


export default function SignupPage() {
  return (
    <AppLayout>
      <Suspense fallback={<div>Loading...</div>}>
        <SignupContent />
      </Suspense>
    </AppLayout>
  );
}

    