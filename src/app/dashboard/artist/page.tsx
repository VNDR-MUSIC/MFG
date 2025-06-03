import { AppLayout } from "@/components/layout/AppLayout";
import { SongUploadForm } from "@/components/dashboard/SongUploadForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ListMusic, MessageSquare, DollarSign, UserCircle } from "lucide-react";

export default function ArtistDashboardPage() {
  // Placeholder data - replace with actual data fetching
  const songs = [
    { id: "1", title: "Sunset Groove", status: "Feedback Received", feedbackCount: 15 },
    { id: "2", title: "Midnight Echoes", status: "Under Review", feedbackCount: 0 },
    { id: "3", title: "City Lights", status: "Draft", feedbackCount: 0 },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-4xl font-bold text-primary mb-2">Artist Dashboard</h1>
          <p className="text-muted-foreground text-lg">Manage your song submissions and view feedback.</p>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
                    <ListMusic className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="text-xs text-muted-foreground">songs submitted</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Feedback Received</CardTitle>
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">15</div>
                    <p className="text-xs text-muted-foreground">total comments on "Sunset Groove"</p>
                </CardContent>
            </Card>
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Credits / Balance</CardTitle>
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$25.00</div>
                    <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/pricing">Add Credits</Link></Button>
                </CardContent>
            </Card>
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Profile</CardTitle>
                    <UserCircle className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">Your Name</div>
                     <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/dashboard/artist/profile">Edit Profile</Link></Button>
                </CardContent>
            </Card>
        </div>

        <section>
          <SongUploadForm />
        </section>

        <section>
          <h2 className="font-headline text-3xl font-semibold mb-6">Your Submitted Songs</h2>
          {songs.length > 0 ? (
            <div className="space-y-4">
              {songs.map((song) => (
                <Card key={song.id} className="bg-card flex flex-col md:flex-row justify-between items-start md:items-center p-4 gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{song.title}</h3>
                    <p className="text-sm text-muted-foreground">Status: <span className={`font-medium ${song.status === "Feedback Received" ? "text-green-400" : "text-yellow-400"}`}>{song.status}</span></p>
                    {song.feedbackCount > 0 && <p className="text-sm text-muted-foreground">Feedback: {song.feedbackCount} comments</p>}
                  </div>
                  <div className="flex gap-2 mt-2 md:mt-0">
                    <Button variant="outline" size="sm">View Details</Button>
                    {song.status === "Feedback Received" && <Button size="sm">View Feedback</Button>}
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground mb-4">You haven&apos;t submitted any songs yet.</p>
              <Button>Submit Your First Song</Button>
            </Card>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
