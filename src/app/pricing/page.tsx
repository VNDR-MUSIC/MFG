
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Star, Zap, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const VSD_LOGO_URL = "https://indiemedia.llc/vsdlogo.jpg";
const VSD_PURCHASE_URL = "https://indiemedia.llc/vsd";

const pricingTiers = [
  {
    name: "Focus Group",
    icon: Users,
    href: "/signup?tier=focus-group",
    cta: "Get Started",
    price: {
      usd: "5",
      vsd: "49",
    },
    description: "Ideal for getting quick, foundational feedback on a new idea or demo.",
    features: [
      "10 Listener Reviews",
      "Basic Demographic Targeting",
      "Written Feedback from each listener",
      "Overall Sentiment Score",
    ],
    recommended: false,
  },
  {
    name: "Premium Review",
    icon: Star,
    href: "/signup?tier=premium-review",
    cta: "Choose Premium",
    price: {
        usd: "10",
        vsd: "99"
    },
    description: "The complete solution. In-depth analysis and powerful AI insights to perfect your track.",
    features: [
      "25 Listener Reviews",
      "Advanced Demographic Targeting",
      "Detailed Written Feedback",
      "AI-Powered Summary & Key Insights",
      "Analysis of Lyrics, Melody & Production",
      "Actionable Recommendations",
      "Priority Support",
    ],
    recommended: true,
  },
  {
    name: "A&R Special",
    icon: Zap,
    href: "/signup?tier=ar-special",
    cta: "Go Pro",
    price: {
        usd: "20",
        vsd: "199"
    },
    description: "Put your song directly in front of industry professionals for expert assessment.",
    features: [
      "Everything in Premium, plus:",
      "Review by 2 A&R Professionals",
      "Detailed Industry Potential Assessment",
      "Personalized Video Feedback Snippet",
      "Network Introduction Opportunities (if applicable)",
    ],
    recommended: false,
  },
];

export default function PricingPage() {
  return (
    <AppLayout>
      <div className="space-y-12">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
            Find Your Perfect Plan
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing for every stage of your music career. Choose your preferred payment method: USD via Stripe or VSD Tokens.
          </p>
        </section>

        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={`flex flex-col bg-card/80 shadow-2xl shadow-primary/10 border-border/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300 ${
                tier.recommended ? "border-2 border-primary ring-4 ring-primary/10 relative" : ""
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-lg shadow-primary/30">
                  Recommended
                </div>
              )}
              <CardHeader className="pb-4">
                <div className="flex items-center justify-center mb-4">
                  <tier.icon className={`h-10 w-10 ${tier.recommended ? 'text-primary' : 'text-accent'}`} />
                </div>
                <CardTitle className="font-headline text-2xl text-center">{tier.name}</CardTitle>
                <CardDescription className="text-center text-muted-foreground h-12 text-sm">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="border-t border-b border-border/20 py-4 my-4 space-y-3">
                    <div className="flex justify-center items-baseline text-center">
                        <span className="text-4xl font-extrabold text-foreground">${tier.price.usd}</span>
                        <span className="text-sm font-semibold text-muted-foreground ml-1">/ song</span>
                    </div>
                     <p className="text-center text-xs text-muted-foreground">OR</p>
                     <div className="flex justify-center items-center text-center">
                        <Link href={VSD_PURCHASE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 group">
                            <Image src={VSD_LOGO_URL} alt="VSD Token" width={20} height={20} className="rounded-full group-hover:opacity-80 transition-opacity"/>
                             <span className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{tier.price.vsd} VSD</span>
                        </Link>
                    </div>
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
                <Button asChild className="w-full text-base py-5" variant={tier.recommended ? "default" : "outline"}>
                  <Link href={tier.href}>{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </section>
        
        <section className="text-center mt-16">
            <h2 className="font-headline text-2xl font-semibold mb-4">Looking for more?</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto text-sm">We also offer monthly subscriptions and custom packages for labels and management teams. Get in touch to discuss your needs.</p>
            <Button asChild variant="secondary" size="lg" className="text-base">
                <Link href="/contact">Contact Sales</Link>
            </Button>
        </section>

         <section className="text-center mt-12">
            <h3 className="font-headline text-xl font-semibold mb-3">What are VSD Tokens?</h3>
            <p className="text-muted-foreground mb-4 max-w-md mx-auto text-sm">
              VSD Tokens are a cryptocurrency used on our platform. Click below to learn more and purchase VSD Tokens to use for song submissions.
            </p>
            <Button asChild className="text-sm">
              <Link href={VSD_PURCHASE_URL} target="_blank" rel="noopener noreferrer">
                <Image src={VSD_LOGO_URL} alt="VSD Token" width={18} height={18} className="mr-2 rounded-full"/>
                Purchase VSD Tokens
              </Link>
            </Button>
        </section>

      </div>
    </AppLayout>
  );
}

