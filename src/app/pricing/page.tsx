
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Star, Zap, Users, UserPlus, PartyPopper, Music, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
// import { VsdLogo } from "@/components/layout/VsdLogo";

const VSD_PURCHASE_URL = "https://vsd.network";

const songReviewTiers = [
  {
    name: "AI-Generated Critique",
    icon: Sparkles,
    href: "/signup?tier=ai-critique",
    cta: "Submit a Song",
    price: {
        usd: "2",
        vsd: "10"
    },
    description: "Get an instant, detailed technical analysis of your song powered by our advanced audio analysis engine.",
    features: [
      "Immediate Feedback (2-3 mins)",
      "In-depth analysis of Production & Mix",
      "Critique of Song Structure & Vocals",
      "Lyrical Content Analysis",
      "Perfect for quick, technical checks",
    ],
  },
  {
    name: "Premium Review",
    icon: Star,
    href: "/signup?tier=premium-review",
    cta: "Submit a Song",
    price: {
        usd: "10",
        vsd: "99"
    },
    description: "In-depth analysis from real listeners to perfect your track. The industry standard.",
    features: [
      "25+ Real Listener Reviews",
      "Advanced Demographic Targeting",
      "Feedback on Emotional Impact",
      "Full 'Feedback Analysis' Access",
      "For market-readiness testing",
    ],
  },
  {
    name: "A&R Special",
    icon: Zap,
    href: "/signup?tier=ar-special",
    cta: "Get Expert Feedback",
    price: {
        usd: "20",
        vsd: "199"
    },
    description: "Put your song directly in front of industry professionals for an expert assessment.",
    features: [
      "Everything in Premium, plus:",
      "Review by 2 A&R Professionals",
      "Detailed Industry Potential Assessment",
      "Personalized Video Feedback Snippet",
    ],
  },
];

const listeningPartyTiers = [
    {
        name: "Split Fee",
        description: "You pay a smaller upfront fee. Each guest pays a small entry fee to join.",
        price: {
            usd: "99",
            vsd: "990"
        },
        priceSuffix: "Artist Fee",
        features: [
            "Guests pay a small fee ($1.99)",
            "Ideal for building a community",
            "Lower upfront cost for the artist",
        ]
    },
    {
        name: "Artist Pays All",
        description: "You cover the entire cost with a single flat fee, so your guests can attend for free.",
        price: {
            usd: "199",
            vsd: "1990"
        },
        priceSuffix: "Flat Fee",
        features: [
            "Free for all your guests to attend",
            "Perfect for promotional events",
            "Maximizes fan attendance",
        ]
    }
]

export default function PricingPage() {
  return (
    <AppLayout>
      <div className="space-y-16">
        <section className="text-center">
            <h1 className="font-headline text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-4">
                Our Services
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                All services require a free account. Once you sign up, you can purchase song reviews or book listening parties on-demand.
            </p>
             <Button asChild size="lg" className="mt-6">
                <Link href="/signup">Create Your Free Account</Link>
            </Button>
        </section>
        
        {/* Song Reviews Section */}
        <section>
            <div className="text-center mb-10">
                 <h2 className="font-headline text-2xl md:text-3xl font-bold mb-3 flex items-center justify-center gap-3">
                    <Music className="text-accent"/>Song Reviews
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-sm">Get detailed, asynchronous feedback reports from our analysis engine or curated listener panel.</p>
            </div>
             <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
              {songReviewTiers.map((tier) => (
                <Card
                  key={tier.name}
                  className="flex flex-col bg-card/80 shadow-2xl shadow-primary/10 border-border/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-center mb-4">
                      <tier.icon className="h-10 w-10 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl text-center">{tier.name}</CardTitle>
                    <CardDescription className="text-center text-muted-foreground h-16 text-sm">{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <div className="border-t border-b border-border/20 py-4 my-4 space-y-3">
                        <div className="flex justify-center items-baseline text-center">
                            <span className="text-4xl font-extrabold text-foreground">${tier.price.usd}</span>
                            <span className="text-sm font-semibold text-muted-foreground ml-1">/ song</span>
                        </div>
                        {/* <p className="text-center text-xs text-muted-foreground">OR</p>
                        <div className="flex justify-center items-center text-center">
                            <Link href={VSD_PURCHASE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 group">
                                <VsdLogo className="h-5 w-5 group-hover:opacity-80 transition-opacity"/>
                                <span className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{tier.price.vsd} VSD</span>
                            </Link>
                        </div> */}
                     </div>
                  </CardContent>
                  <CardContent className="flex-grow">
                    <ul className="space-y-3 text-sm">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full text-base py-5" variant="outline">
                      <Link href={tier.href}>{tier.cta}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
        </section>

        {/* Listening Party Section */}
        <section>
            <div className="text-center mb-10">
                <h2 className="font-headline text-2xl md:text-3xl font-bold mb-3 flex items-center justify-center gap-3">
                    <PartyPopper className="text-accent"/>Live Listening Parties
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-sm">Host an exclusive, real-time listening event for your biggest fans.</p>
            </div>
             <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-4xl mx-auto">
              {listeningPartyTiers.map((tier) => (
                <Card
                  key={tier.name}
                  className="flex flex-col bg-card/80 shadow-2xl shadow-accent/10 border-border/20 hover:border-accent/50 hover:shadow-accent/20 transition-all duration-300"
                >
                  <CardHeader className="pb-4">
                     <div className="flex items-center justify-center mb-4">
                      <PartyPopper className="h-10 w-10 text-accent" />
                    </div>
                    <CardTitle className="font-headline text-2xl text-center">{tier.name}</CardTitle>
                    <CardDescription className="text-center text-muted-foreground h-12 text-sm">{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <div className="border-t border-b border-border/20 py-4 my-4 space-y-3">
                        <div className="flex justify-center items-baseline text-center">
                            <span className="text-4xl font-extrabold text-foreground">${tier.price.usd}</span>
                            <span className="text-sm font-semibold text-muted-foreground ml-1">/ event</span>
                        </div>
                         {/* <p className="text-center text-xs text-muted-foreground">OR</p>
                        <div className="flex justify-center items-center text-center">
                            <Link href={VSD_PURCHASE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 group">
                                <VsdLogo className="h-5 w-5 group-hover:opacity-80 transition-opacity"/>
                                <span className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{tier.price.vsd} VSD</span>
                            </Link>
                        </div> */}
                     </div>
                  </CardContent>
                  <CardContent className="flex-grow">
                    <ul className="space-y-3 text-sm">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-accent mr-2 mt-0.5 shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full text-base py-5" variant="outline">
                      <Link href="/dashboard/artist/listening-party/create">Book a Party</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
        </section>

        <section className="text-center mt-16">
            <h2 className="font-headline text-2xl font-semibold mb-4">Custom & Subscription Plans</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto text-sm">We also offer monthly subscriptions and custom packages for labels, managers, and power users. Get in touch to discuss your specific needs.</p>
            <Button asChild variant="secondary" size="lg" className="text-base">
                <Link href="/contact">Contact Sales</Link>
            </Button>
        </section>

      </div>
    </AppLayout>
  );
}
