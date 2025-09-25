import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const annualPerks = [
  "Access to the 12-Month Success Syllabus",
  "All specialized 'Operation' courses",
  "$500 VSD tokens upon enrollment",
  "Free SoundKlix.com artist membership",
  "Guaranteed artist interview and radio air play",
  "Unlimited distribution for life (all major platforms)",
  "$500 credit for Music Focus Group",
  "Exclusive access to IMG's Partner Network",
  "Feature on The Innerview podcast upon graduation",
];

const biannualPerks = [
  ...annualPerks,
  "Two 1-on-1 mentorship sessions per year",
  "Priority access to live tutoring sessions",
  "Direct line to course instructors",
];

export default function MembershipPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Join the Uprising
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Choose your commitment. Seize your power. This isn't a subscription; it's your enlistment in the war for artistic independence.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="animated-gradient-border">
          <Card className="flex flex-col h-full card-gradient-background">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-headline">Annual</CardTitle>
              <CardDescription className="text-lg">The 12-Month Campaign</CardDescription>
              <p className="text-4xl font-bold font-headline mt-4 text-primary">$1499<span className="text-lg font-normal text-muted-foreground">/year</span></p>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {annualPerks.map((perk, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{perk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" asChild>
                <Link href="/login">Enroll Annually</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="animated-gradient-border">
          <Card className="flex flex-col h-full card-gradient-background">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-headline">Biannual</CardTitle>
              <CardDescription className="text-lg">The 2-Year Siege</CardDescription>
              <p className="text-4xl font-bold font-headline mt-4 text-accent">$2499<span className="text-lg font-normal text-muted-foreground">/two years</span></p>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {biannualPerks.map((perk, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" asChild variant="accent">
                <Link href="/login">Enroll for the Long Haul</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
