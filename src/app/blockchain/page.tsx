import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Globe, Link as LinkIcon, Lock } from "lucide-react";
import BlockchainQA from "./BlockchainQA";

const concepts = [
  {
    icon: Globe,
    title: "What is a Blockchain?",
    description: "Think of it as a public, digital receipt book that's shared among many computers. Once a transaction is recorded, it's permanent and can't be changed. This makes it super secure and transparent."
  },
  {
    icon: DollarSign,
    title: "What is Cryptocurrency?",
    description: "It's digital money, like the VSD tokens you get. Instead of a bank, the blockchain (that digital receipt book) keeps track of who owns what. You can use it to buy, sell, or trade directly with others."
  },
  {
    icon: Lock,
    title: "How is it Secure?",
    description: "Every transaction is linked to the one before it, creating a chain. This chain is protected by complex math (cryptography), making it nearly impossible to tamper with. It's security by the community, for the community."
  },
  {
    icon: LinkIcon,
    title: "How You'll Use VSD Tokens",
    description: "Your $500 in VSD tokens are your key to the IMG ecosystem. Use them for exclusive mentorships, focus groups, special merch drops, or to collaborate with other artists in our network. It's your stake in the underground economy."
  },
];


export default function BlockchainPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <Badge variant="accent" className="mb-4">KNOWLEDGE IS POWER</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Crypto & Blockchain, Demystified
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          The future of ownership is decentralized. Here’s the bare-knuckle breakdown of the tech that puts power back in your hands. No jargon, just the essentials.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
        {concepts.map((concept, index) => (
          <div key={index} className="animated-gradient-border">
            <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <concept.icon className="w-8 h-8 text-primary" />
                  <CardTitle className="text-2xl font-headline">{concept.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{concept.description}</p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
      
      <BlockchainQA />

    </div>
  );
}
