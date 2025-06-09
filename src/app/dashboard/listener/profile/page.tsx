
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ListenerProfilePage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-4xl font-bold text-primary mb-2">Listener Profile</h1>
          <p className="text-muted-foreground text-lg">View your listener profile details.</p>
        </section>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Listener profile details and editing functionality will be available here soon. You'll be able to see your review statistics and manage your information.
            </p>
            {/* Placeholder for profile data */}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

    