import { Badge } from "@/components/ui/badge";
import ContractAnalysis from "./ContractAnalysis";

export default function ContractAnalyzerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <Badge variant="outline" className="mb-4">AI-POWERED INTEL</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Contract Analyzer
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Deconstruct the legalese. Unmask the traps. Paste your contract below, and our AI will dissect it, highlighting predatory clauses and translating complex terms into plain English.
        </p>
      </section>
      
      <ContractAnalysis />
    </div>
  );
}
