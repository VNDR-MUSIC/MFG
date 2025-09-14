import { Badge } from "@/components/ui/badge";
import ContractAnalysis from "./ContractAnalysis";
import ContractAnalysisExample from "./ContractAnalysisExample";

export default function ContractAnalyzerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <Badge variant="accent" className="mb-4">AI-POWERED INTEL</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Contract Analyzer
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Deconstruct the legalese. Unmask the traps. Our AI will dissect your contract, highlighting predatory clauses and translating complex terms into plain English.
        </p>
      </section>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
        <ContractAnalysisExample />
        <ContractAnalysis />
      </div>
    </div>
  );
}
