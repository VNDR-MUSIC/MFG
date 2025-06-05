import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MailCheck, History, Music, UserCircle, Settings } from "lucide-react";
import Link from "next/link";

const reviewInvites = [
  { id: "1", songTitle: "Electric Dreams", artistName: "Synthwave Sorcerer", genre: "Electronic", dueDate: "2024-08-15" },
  { id: "2", songTitle: "Acoustic Heart", artistName: "Folk Storyteller", genre: "Acoustic", dueDate: "2024-08-10" },
];

const reviewHistory = [
  { id: "3", songTitle: "Rock Anthem X", artistName: "Stadium Kings", dateReviewed: "2024-07-20", yourRating: 4 },
  { id: "4", songTitle: "Smooth Jazz Night", artistName: "The Night Owls", dateReviewed: "2024-07-15", yourRating: 5 },
];

export default function ListenerDashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-4xl font-bold text-primary mb-2">Listener Dashboard</h1>
          <p className="text-muted-foreground text-lg">Review new music and track your feedback history.</p>
        </section>

         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Invites</CardTitle>
                    <MailCheck className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{reviewInvites.length}</div>
                    <p className="text-xs text-muted-foreground">songs awaiting your feedback</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Songs Reviewed</CardTitle>
                    <History className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{reviewHistory.length}</div>
                    <p className="text-xs text-muted-foreground">total songs reviewed</p>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Preferred Genres</CardTitle>
                    <Music className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Electronic</Badge>
                        <Badge variant="secondary">Rock</Badge>
                        <Badge variant="secondary">Indie</Badge>
                    </div>
                     <Button variant="link" asChild className="p-0 h-auto text-xs text-primary mt-1"><Link href="/dashboard/listener/preferences">Edit Preferences</Link></Button>
                </CardContent>
            </Card>
             <Card className="bg-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Listener Profile</CardTitle>
                    <UserCircle className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">MusicLover23</div>
                    <Button variant="link" asChild className="p-0 h-auto text-xs text-primary"><Link href="/dashboard/listener/profile">View Profile</Link></Button>
                </CardContent>
            </Card>
        </div>


        <section>
          <h2 className="font-headline text-3xl font-semibold mb-6 flex items-center">
            <MailCheck className="h-7 w-7 mr-3 text-accent" /> Review Invites
          </h2>
          {reviewInvites.length > 0 ? (
            <div className="space-y-4">
              {reviewInvites.map((invite) => (
                <Card key={invite.id} className="bg-card">
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">{invite.songTitle}</CardTitle>
                    <CardDescription>by {invite.artistName} - Genre: {invite.genre}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Due Date: {invite.dueDate}</p>
                  </CardContent>
                  <CardFooter>
                    <Button>Listen & Review</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground mb-4">No pending review invites at the moment. Check back soon!</p>
            </Card>
          )}
        </section>

        <section>
          <h2 className="font-headline text-3xl font-semibold mb-6 flex items-center">
            <History className="h-7 w-7 mr-3 text-accent" /> Review History
          </h2>
          {reviewHistory.length > 0 ? (
            <div className="space-y-4">
              {reviewHistory.map((review) => (
                <Card key={review.id} className="bg-card p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{review.songTitle}</h3>
                      <p className="text-sm text-muted-foreground">by {review.artistName}</p>
                    </div>
                    <Badge variant="outline">Rated: {review.yourRating}/5</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Reviewed on: {review.dateReviewed}</p>
                </Card>
              ))}
            </div>
          ) : (
             <Card className="bg-card p-8 text-center">
              <p className="text-muted-foreground">Your review history is empty. Start reviewing songs to see them here.</p>
            </Card>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
