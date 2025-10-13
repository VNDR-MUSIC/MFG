
import SocialMediaAnalysis from "./SocialMediaAnalysis";
import { Badge } from "@/components/ui/badge";
import SocialMediaAnalysisExample from "./SocialMediaAnalysisExample";
import { TrendingUp } from "lucide-react";

export default function SocialMediaAnalyzerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <Badge variant="accent" className="mb-4">AI-POWERED INTEL</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4 flex items-center justify-center gap-4">
          <TrendingUp className="w-10 h-10" />
          Social Media Impact Analyzer
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Before you post, run it through the "Oracle". Our AI analyzes your content against your brand persona to predict its impact, identify risks, and give you the strategic edge.
        </p>
      </section>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
        <SocialMediaAnalysisExample />
        <SocialMediaAnalysis />
      </div>
    </div>
  );
}

    