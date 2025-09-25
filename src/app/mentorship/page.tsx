
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Calendar, Video, Star } from "lucide-react";

const mentorshipPerks = [
  "60-minute private video call with a vetted industry expert.",
  "In-depth analysis of your current project (e.g., song, release plan).",
  "Actionable feedback and a personalized strategy.",
  "Follow-up email summary with key takeaways and resources."
];

export default function MentorshipPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          1-on-1 Mentorship
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Get direct, personalized guidance from a professional who has been in your shoes. This is your chance to break through creative blocks and get expert feedback.
        </p>
      </section>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Pricing and Details Card */}
        <div className="lg:col-span-2">
            <div className="animated-gradient-border h-full">
              <Card className="flex flex-col h-full card-gradient-background">
                <CardHeader>
                  <CardTitle className="text-3xl font-headline">Private Session</CardTitle>
                  <CardDescription>Everything you need to level up.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="mb-8">
                     <p className="text-5xl font-bold font-headline text-primary">$299<span className="text-xl font-normal text-muted-foreground">/session</span></p>
                  </div>
                  <ul className="space-y-4">
                    {mentorshipPerks.map((perk, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                        <span className="text-muted-foreground">{perk}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                 <CardFooter>
                  <Button className="w-full" size="lg" disabled>
                    Proceed to Payment (Coming Soon)
                  </Button>
                </CardFooter>
              </Card>
            </div>
        </div>

        {/* Booking Card */}
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Calendar /> Book Your Time</CardTitle>
                    <CardDescription>Select a time that works for you. Integration with a calendar booking service is required.</CardDescription>
                </CardHeader>
                <CardContent className="text-center py-12 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground mb-4">Calendar booking will appear here.</p>
                    <Button disabled>Connect Calendar to Book</Button>
                </CardContent>
            </Card>
        </div>
      </div>

       <section className="text-center mt-20 max-w-3xl mx-auto">
        <h2 className="text-3xl font-headline font-bold">How It Works</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="font-semibold mb-2">Book & Pay</h3>
            <p className="text-sm text-muted-foreground">Choose your time and securely pay for your session.</p>
          </div>
          <div className="flex flex-col items-center text-center">
             <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-2xl font-bold text-primary">2</span>
            </div>
            <h3 className="font-semibold mb-2">Submit Your Work</h3>
            <p className="text-sm text-muted-foreground">You'll receive a link to upload the project or questions you want to discuss.</p>
          </div>
           <div className="flex flex-col items-center text-center">
             <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-2xl font-bold text-primary">3</span>
            </div>
            <h3 className="font-semibold mb-2">Meet Your Mentor</h3>
            <p className="text-sm text-muted-foreground">Join the video call and get ready for a career-changing conversation.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
