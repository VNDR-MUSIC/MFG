
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Scale, Target, CheckCircle, XCircle, BarChart3, TrendingUp, Lightbulb } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import placeholderImages from "@/app/lib/placeholder-images.json";

const traditionalModel = [
    { text: "Rely on friends & family for feedback", icon: XCircle, color: "text-destructive" },
    { text: "Guess what the market wants", icon: XCircle, color: "text-destructive" },
    { text: "Expensive, time-consuming releases", icon: XCircle, color: "text-destructive" },
    { text: "High risk of commercial failure", icon: XCircle, color: "text-destructive" },
    { text: "Limited to your existing network", icon: XCircle, color: "text-destructive" },
];

const newModel = [
    { text: "Get unbiased, data-driven insights", icon: CheckCircle, color: "text-primary" },
    { text: "Understand your target audience deeply", icon: CheckCircle, color: "text-primary" },
    { text: "Mitigate risk before spending on marketing", icon: CheckCircle, color: "text-primary" },
    { text: "Release with confidence", icon: CheckCircle, color: "text-primary" },
    { text: "Access major-label tools", icon: CheckCircle, color: "text-primary" },
];


export default function WhyUsPage() {
  return (
    <AppLayout>
      <div className="space-y-16">
        <section className="text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-extrabold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mb-4 bg-[length:300%_300%] animate-button-gradient">
                The Paradigm Shift for Independent Artists
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                For decades, a massive wall has stood between independent artists and the data-driven tools of major labels. MusicFocus.Group is not just a service—it's the demolition crew for that wall.
            </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-card p-8 rounded-lg border border-border/20">
                <h3 className="font-headline text-2xl font-bold mb-4">The Old Way (Without Data)</h3>
                <ul className="space-y-3">
                    {traditionalModel.map(item => (
                        <li key={item.text} className="flex items-center gap-3 text-muted-foreground">
                            <item.icon className={`h-5 w-5 shrink-0 ${item.color}`} />
                            <span>{item.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
             <div className="bg-card p-8 rounded-lg border-2 border-primary shadow-2xl shadow-primary/20">
                <h3 className="font-headline text-2xl font-bold mb-4 text-primary">The New Way (With MusicFocus.Group)</h3>
                <ul className="space-y-3">
                    {newModel.map(item => (
                        <li key={item.text} className="flex items-center gap-3 text-foreground">
                            <item.icon className={`h-5 w-5 shrink-0 ${item.color}`} />
                            <span>{item.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
                <h2 className="font-headline text-3xl font-bold mb-4 flex items-center gap-3"><Scale className="text-accent h-8 w-8" />Why This is a HUGE Deal</h2>
                <div className="space-y-4 text-muted-foreground">
                    <p>
                        Major labels don't release music hoping it will be a hit—they release it <span className="font-bold text-primary">knowing</span> it will be. They spend millions on focus groups to eliminate guesswork. They test everything: the beat drop, the chorus, the bridge, even the album art.
                    </p>
                    <p>
                        This process has been their exclusive advantage, creating a system where only those with massive budgets could compete effectively.
                    </p>
                     <p className="text-foreground font-semibold">
                        We are fundamentally changing that. By giving you direct access to the same methodology, we are leveling the playing field. For the first time, your talent can be paired with the same strategic tools as the world's biggest stars.
                    </p>
                </div>
            </div>
             <div className="order-1 md:order-2 aspect-square relative rounded-lg overflow-hidden shadow-lg">
                <Image 
                    src={placeholderImages.analyticsData.src}
                    alt="A chart showing upward trends"
                    data-ai-hint={placeholderImages.analyticsData.hint}
                    fill
                    className="object-cover"
                />
              </div>
        </section>

        <section className="text-center bg-card p-10 rounded-lg shadow-2xl shadow-accent/20">
             <h2 className="font-headline text-3xl font-bold text-primary mb-4">Your Time Is Now</h2>
             <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
               Stop competing on an uneven field. Start competing with the power of data. Create your free account and discover what a real focus group can do for your next release.
             </p>
             <Button asChild size="lg">
                <Link href="/signup">Get Started & Submit a Song</Link>
            </Button>
        </section>
      </div>
    </AppLayout>
  );
}
