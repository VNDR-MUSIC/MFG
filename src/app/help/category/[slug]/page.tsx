
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Mic, Headphones, BarChart3, Settings, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { MIULogo } from "@/components/layout/MIULogo";

const allArticles = {
  "for-artists": {
    name: "For Artists",
    icon: Mic,
    articles: [
      { slug: "submitting-your-first-song", title: "Submitting Your First Song: A Step-by-Step Guide", excerpt: "Learn the entire process from uploading your track to choosing the right feedback tier." },
      { slug: "interpreting-feedback-reports", title: "How to Interpret Your Feedback Report", excerpt: "Turn raw comments and ratings into actionable insights to improve your music." },
      { slug: "understanding-ai-critique", title: "Understanding the AI Critique", excerpt: "A deep dive into what our AI looks for in production, arrangement, and marketability." },
      { slug: "hosting-listening-party", title: "Hosting a Successful Listening Party", excerpt: "Best practices for engaging your fans and gathering real-time feedback during a live event." },
    ]
  },
  "for-listeners": {
    name: "For Listeners",
    icon: Headphones,
    articles: [
      { slug: "how-to-give-great-feedback", title: "How to Give Great, Constructive Feedback", excerpt: "Learn what artists find most valuable and how to articulate your thoughts effectively." },
      { slug: "understanding-vsd-rewards", title: "Understanding VSD Rewards & Listener Tiers", excerpt: "Discover how our rewards system works and how you can level up as a tastemaker." },
      { slug: "navigating-the-review-queue", title: "Navigating the Review Queue", excerpt: "Tips for finding music you'll love to review and managing your pending invites." },
    ]
  },
  "industry-insights": {
    name: "Industry Insights",
    icon: BarChart3,
    articles: [
      { slug: "power-of-focus-groups", title: "The Power of Music Focus Groups", excerpt: "Why do major labels rely on them? A look into the science of data-driven A&R." },
      { slug: "commercial-potential-explained", title: "What 'Commercial Potential' Really Means", excerpt: "Breaking down the key ingredients that can turn a great song into a chart-topping hit." },
    ]
  },
   "account": {
    name: "Account & Billing",
    icon: Settings,
    articles: [
      { slug: "managing-your-profile", title: "Managing Your Profile and Preferences", excerpt: "How to update your display name, bio, and genre preferences." },
    ]
  },
  "general": {
    name: "General",
    icon: HelpCircle,
    articles: [
      { slug: "faq", title: "Frequently Asked Questions", excerpt: "Find answers to the most common questions about our platform and services." },
    ]
  },
};

type PageProps = {
  params: {
    slug: keyof typeof allArticles;
  };
};

export default function CategoryPage({ params }: PageProps) {
  const { slug } = params;
  const category = allArticles[slug];

  if (!category) {
    return (
      <AppLayout>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive">Category not found</h1>
          <p className="text-muted-foreground mt-2">The requested help category does not exist.</p>
          <Button asChild className="mt-4"><Link href="/help">Back to Help Center</Link></Button>
        </div>
      </AppLayout>
    );
  }

  const CategoryIcon = category.icon;

  return (
    <AppLayout>
      <div className="space-y-12">
        <section>
          <Button asChild variant="outline" size="sm" className="mb-6">
            <Link href="/help">← Back to Help Center</Link>
          </Button>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-2 flex items-center gap-3">
            <CategoryIcon className="h-8 w-8 text-accent" />
            {category.name}
          </h1>
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <span>Powered by</span>
            <MIULogo className="w-20 h-10" />
          </div>
        </section>

        <section className="space-y-4">
          {category.articles.map(article => (
            <Link key={article.slug} href={`/help/article/${article.slug}`}>
              <Card className="bg-card/80 hover:bg-card/100 hover:border-primary/50 transition-all group">
                <CardHeader>
                  <CardTitle className="font-headline text-xl flex items-center justify-between group-hover:text-primary transition-colors">
                    <span className="flex items-center gap-3"><FileText className="h-5 w-5 text-muted-foreground"/>{article.title}</span>
                    <ArrowRight className="h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"/>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{article.excerpt}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>
      </div>
    </AppLayout>
  );
}
