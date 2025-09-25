

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Users, AlertTriangle, Phone } from "lucide-react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
          Apply for Your Seat
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          This isn't a subscription; it's an application for enlistment. We are looking for the most dedicated artists to join our next cohort.
        </p>
      </section>

       <section className="mb-16 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-none">
                <div className="animated-gradient-border">
                    <AccordionTrigger className="p-6 text-left hover:no-underline bg-card/80 backdrop-blur-sm rounded-lg text-destructive hover:bg-destructive/10 transition-colors">
                        <div className="flex items-center gap-4">
                             <AlertTriangle className="w-8 h-8 text-destructive flex-shrink-0"/>
                             <div>
                                <h3 className="text-xl font-headline font-semibold text-destructive">
                                    Important: Read Before Applying
                                </h3>
                                <p className="text-sm text-destructive/80 mt-1">
                                    Why our application process is selective.
                                </p>
                             </div>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <Card className="bg-transparent border-none rounded-t-none">
                        <CardContent className="text-primary-foreground/80 space-y-4 pt-6">
                            <p>
                            The Music Industry University is not a content library; it's a hands-on, mentorship-driven program. We intentionally keep our student body small and selective.
                            </p>
                            <p>
                            Our commitment is to provide real, personalized guidance from industry veterans. To do that, we must give each student the proper time, respect, and focus they deserve. We don't sell courses, we build careers. Your application helps us find the artists who are most ready to put in the work.
                            </p>
                        </CardContent>
                        </Card>
                    </AccordionContent>
                </div>
            </AccordionItem>
          </Accordion>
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
              <Button className="w-full" size="lg" asChild variant="default">
                <Link href="/apply">Apply Annually</Link>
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
                    <Check className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" asChild variant="default">
                <Link href="/apply">Apply for the Long Haul</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
      
       <section className="text-center mt-20 max-w-2xl mx-auto">
            <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 border border-primary/20 rounded-full w-16 h-16 flex items-center justify-center">
                        <Phone className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="mt-4">Have Questions?</CardTitle>
                    <CardDescription>
                        Our admissions advisors are available to help you decide if this program is the right fit for your career.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild size="lg">
                        <a href="tel:727-555-5555">Call (727) 555-5555</a>
                    </Button>
                </CardContent>
            </Card>
        </section>

    </div>
  );
}

    