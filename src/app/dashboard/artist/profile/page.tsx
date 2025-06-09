
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ArtistProfilePage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Artist Profile</h1>
          <p className="text-muted-foreground text-base">Manage your profile information.</p>
        </section>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-xl">Edit Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              Profile editing functionality is coming soon. Here you will be able to update your display name, contact information, and other artist-specific details.
            </p>
            {/* Placeholder for form elements */}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
