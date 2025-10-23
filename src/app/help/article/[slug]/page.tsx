
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { articles } from "@/lib/kb-articles"; // Assuming articles are defined here
import { MIULogo } from "@/components/layout/MIULogo";

type PageProps = {
  params: {
    slug: string;
  };
};

export default function ArticlePage({ params }: PageProps) {
  const { slug } = params;
  const article = articles[slug];

  if (!article) {
    return (
      <AppLayout>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive">Article Not Found</h1>
          <p className="text-muted-foreground mt-2">The requested article does not exist.</p>
          <Button asChild className="mt-4"><Link href="/help">Back to Help Center</Link></Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href={`/help/category/${article.categorySlug}`}>← Back to {article.categoryName}</Link>
          </Button>
          <p className="text-sm text-accent font-semibold">{article.categoryName}</p>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mt-1">{article.title}</h1>
        </div>

        <div className="prose prose-invert lg:prose-lg max-w-none text-foreground/90 prose-headings:text-primary prose-headings:font-headline prose-a:text-accent hover:prose-a:text-accent/80 prose-strong:text-foreground">
          {article.content}
        </div>
        
         <div className="border-t border-border/50 pt-8 mt-12 flex flex-col items-center gap-4">
            <h3 className="font-headline text-lg font-semibold">Was this article helpful?</h3>
            <div className="flex gap-4 justify-center">
                <Button variant="outline">Yes</Button>
                <Button variant="outline">No</Button>
            </div>
             <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                <span>Article provided by</span>
                <MIULogo className="w-16 h-8" />
            </div>
        </div>
      </div>
    </AppLayout>
  );
}
