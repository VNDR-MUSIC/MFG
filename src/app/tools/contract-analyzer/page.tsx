import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText } from "lucide-react";
import Link from "next/link";

export default function ContractAnalyzerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Contract Analyzer
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Deconstruct the legalese. Unmask the traps. While our AI analyzer is being fine-tuned in the lab, arm yourself with our battle-tested templates and knowledge base.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Card className="border-border/60">
          <CardHeader>
            <FileText className="w-10 h-10 text-accent mb-4" />
            <CardTitle className="font-headline text-2xl">Coming Soon: AI Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Our AI tool will dissect contracts, highlight predatory clauses, and translate complex terms into plain English. Stay tuned for deployment.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <Download className="w-10 h-10 text-primary mb-4" />
            <CardTitle className="font-headline text-2xl">Armory: Templates & Guides</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Get immediate access to contract templates and in-depth analysis guides by enrolling in the <Link href="/#the-publishers-gambit" className="text-primary underline hover:text-accent">Publisher's Gambit</Link> course.
            </p>
            <Button asChild>
              <Link href="/membership">Enroll to Access</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
