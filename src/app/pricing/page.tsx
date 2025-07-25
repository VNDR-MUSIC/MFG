
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Star, Zap, ShoppingCart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const VSD_LOGO_URL = "https://indiemedia.llc/vsdlogo.jpg";
const VSD_PURCHASE_URL = "https://indiemedia.llc/vsd";

const Users = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const pricingTiers = [
  {
    name: "Focus Group",
    usdPrice: "5",
    vsdPrice: "49",
    pricePeriod: "/ song",
    description: "Get feedback from a targeted group of listeners.",
    features: [
      "10 Listener Reviews",
      "Basic Demographic Targeting",
      "Written Feedback",
      "Overall Sentiment Score",
    ],
    cta: "Get Started",
    href: "/signup?tier=focus-group",
    icon: Users,
    recommended: false,
  },
  {
    name: "Premium Review",
    usdPrice: "10",
    vsdPrice: "99",
    pricePeriod: "/ song",
    description: "In-depth analysis and AI-powered insights.",
    features: [
      "25 Listener Reviews",
      "Advanced Demographic Targeting",
      "Detailed Written Feedback",
      "AI-Powered Summary & Key Insights",
      "Actionable Recommendations",
      "Priority Support",
    ],
    cta: "Choose Premium",
    href: "/signup?tier=premium-review",
    icon: Star,
    recommended: true,
  },
  {
    name: "A&R Special",
    usdPrice: "20",
    vsdPrice: "199",
    pricePeriod: "/ song",
    description: "Direct feedback from industry professionals.",
    features: [
      "Everything in Premium",
      "Review by 2 A&R Professionals",
      "Industry Potential Assessment",
      "Personalized Video Feedback Snippet",
      "Network Introduction Opportunities (if applicable)",
    ],
    cta: "Go Pro",
    href: "/signup?tier=ar-special",
    icon: Zap,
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
            Choose your preferred payment method: USD via Stripe or VSD Tokens. Transparent pricing for every stage of your music career.
          </p>
        </section>

        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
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
                <CardDescription className="text-center text-muted-foreground h-10 text-sm">{tier.description}</CardDescription>
                
                <div className="text-center mt-6 space-y-3">
                  {/* USD Price Option */}
                  <div className="flex items-center justify-center gap-2">
                    <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                    <span className="text-2xl font-bold text-foreground">${tier.usdPrice}</span>
                    <span className="text-lg font-semibold text-foreground">USD</span>
                    <span className="text-xs text-muted-foreground self-end pb-1">{tier.pricePeriod} (via Stripe)</span>
                  </div>
                  
                  <div className="text-center text-xs text-muted-foreground my-2">OR</div>

                  {/* VSD Token Price Option */}
                  <div className="flex items-center justify-center">
                    <Link href={VSD_PURCHASE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 group">
                      <Image src={VSD_LOGO_URL} alt="VSD Token" width={24} height={24} className="rounded-full group-hover:opacity-80 transition-opacity"/>
                      <span className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{tier.vsdPrice}</span>
                      <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors ml-1">VSD</span>
                      <span className="text-xs text-muted-foreground self-end pb-1">{tier.pricePeriod}</span>
                    </Link>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow mt-4">
                <ul className="space-y-3 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
                      <span>{feature}</span>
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
