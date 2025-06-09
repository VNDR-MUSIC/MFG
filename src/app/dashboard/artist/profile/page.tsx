
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';

export default function ArtistProfilePage() {
  const { currentUser, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!currentUser) {
    return (
      <AppLayout>
        <div className="text-center py-10">
          <h1 className="font-headline text-2xl font-bold text-primary mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-6 text-sm">Please log in to view your artist profile.</p>
          <Button asChild><Link href="/login">Login</Link></Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Artist Profile</h1>
          <p className="text-muted-foreground text-base">Manage your public-facing artist information.</p>
        </section>

        <Card className="bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl">Edit Your Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              The artist profile editing feature is temporarily simplified to help resolve a build issue.
              Full functionality will be restored soon. Thank you for your patience!
            </p>
            {/* Artist profile editing form was here and will be re-integrated */}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
