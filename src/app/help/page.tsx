
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookOpen, Mic, Headphones, Search, BarChart3, Settings, HelpCircle } from "lucide-react";
import Link from "next/link";
import { MIULogo } from "@/components/layout/MIULogo";

const categories = [
  {
    name: "For Artists",
    slug: "for-artists",
    icon: Mic,
    description: "Learn how to submit songs, interpret feedback, and use our tools to launch a hit.",
  },
  {
    name: "For Listeners",
    slug: "for-listeners",
    icon: Headphones,
    description: "Find out how to give great feedback, earn rewards, and become a top tastemaker.",
  },
  {
    name: "Industry Insights",
    slug: "industry-insights",
    icon: BarChart3,
    description: "Understand the 'why' behind focus groups and how data shapes the music industry.",
  },
  {
    name: "Account & Billing",
    slug: "account",
    icon: Settings,
    description: "Manage your profile, preferences, and payment information.",
  },
  {
    name: "General",
    slug: "general",
    icon: HelpCircle,
    description: "Answers to frequently asked questions about the platform.",
  },
];

export default function HelpCenterPage() {
  return (
    <AppLayout>
      <div className="space-y-12">
        <section className="text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
             <BookOpen className="h-10 w-10 text-accent" /> Knowledge Base
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Your comprehensive guide to mastering MusicFocus.Group and understanding the music industry's secrets.
          </p>
          <div className="mt-8 max-w-lg mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search for articles..." className="w-full text-base py-6 pl-12 rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
            <span>Powered by</span>
            <MIULogo className="w-24 h-12" />
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.slug} href={`/help/category/${category.slug}`}>
              <Card className="bg-card/80 hover:border-primary/50 hover:shadow-primary/10 transition-all h-full flex flex-col group hover:-translate-y-1">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">{category.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>
      </div>
    </AppLayout>
  );
}
