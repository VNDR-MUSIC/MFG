
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ListenerPreferencesPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Listener Preferences</h1>
          <p className="text-muted-foreground text-base">Manage your music genre preferences to receive relevant review invites.</p>
        </section>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-xl">Edit Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4 text-sm">
              Genre selection and other preference settings will be available here soon. This will help us match you with songs you'll enjoy reviewing.
            </p>
            {/* Placeholder for genre selection form */}
            <Button disabled>Save Preferences (Coming Soon)</Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
