import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Box, CircleDollarSign, EyeOff, Gavel, Handshake, Landmark, Megaphone, Network, Rabbit, ShieldOff, Telescope, TowerControl } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const beforeState = [
    {
        icon: ShieldOff,
        title: "The Dependent",
        text: "Relies on labels and distributors, giving away ownership and control of your music and career.",
    },
    {
        icon: EyeOff,
        title: "The Unseen",
        text: "Struggles for visibility in a saturated market, dependent on the whims of algorithms and playlists.",
    },
    {
        icon: Rabbit,
        title: "The Short-Sighted",
        text: "Chases short-term trends and vanity metrics (likes, streams) without a long-term strategy for career growth.",
    },
    {
        icon: Box,
        title: "The Commodity",
        text: "Sees their art as just songs, not as assets that can be leveraged to build a multi-faceted business.",
    }
]

const afterState = [
    {
        icon: TowerControl,
        title: "The Owner",
        text: "Controls your own intellectual property, distribution, and revenue streams, making the industry work for you.",
    },
    {
        icon: Telescope,
        title: "The Visionary",
        text: "Builds a direct relationship with a loyal fanbase, creating a sustainable career independent of trends.",
    },
    {
        icon: Landmark,
        title: "The Empire Builder",
        text: "Executes a long-term plan, turning artistic talent into a lasting legacy and generational wealth.",
    },
    {
        icon: Network,
        title: "The Mogul",
        text: "Leverages a single song into multiple products, from merchandise and courses to sync licenses and beyond.",
    }
]

const getImageData = (id: string) => {
    const imageData = PlaceHolderImages.find(img => img.id === id);
    if (!imageData) {
        return {
            image: "https://picsum.photos/seed/placeholder/1920/1080",
            imageHint: "placeholder image"
        }
    }
    return {
        image: imageData.imageUrl,
        imageHint: imageData.imageHint
    }
}

export default function RoadmapPage() {
    const { image, imageHint } = getImageData("roadmap-background");
    
    return (
        <div className="relative min-h-screen">
             <Image 
                src={image} 
                alt="Roadmap background" 
                fill 
                className="object-cover"
                data-ai-hint={imageHint}
            />
            <div className="absolute inset-0 bg-black/70" />
            <div className="relative z-10 container mx-auto px-4 py-12 text-white">
                <section className="text-center mb-16">
                    <Badge variant="accent" className="mb-4 text-sm">THE TRANSFORMATION</Badge>
                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
                        From Artist to Empire Builder
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                        This isn't just another music course. It's a system designed to rewire your entire approach to the industry. See the journey from where you are to where you will be.
                    </p>
                </section>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* BEFORE */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-headline font-bold text-center text-destructive">The Artist Today: The Pawn</h2>
                        {beforeState.map((item, index) => (
                             <div key={index} className="animated-gradient-border">
                                <Card className="bg-card/80 backdrop-blur-sm h-full border-destructive/20">
                                    <CardHeader className="flex-row items-center gap-4">
                                        <div className="p-3 rounded-md bg-destructive/10 border border-destructive/20">
                                            <item.icon className="w-6 h-6 text-destructive"/>
                                        </div>
                                        <CardTitle className="text-xl font-headline text-white">{item.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{item.text}</p>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                    
                    {/* AFTER */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-headline font-bold text-center text-primary">The Artist Tomorrow: The King</h2>
                         {afterState.map((item, index) => (
                             <div key={index} className="animated-gradient-border">
                                <Card className="bg-card/80 backdrop-blur-sm h-full border-primary/20">
                                    <CardHeader className="flex-row items-center gap-4">
                                        <div className="p-3 rounded-md bg-primary/10 border border-primary/20">
                                            <item.icon className="w-6 h-6 text-primary"/>
                                        </div>
                                        <CardTitle className="text-xl font-headline text-white">{item.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{item.text}</p>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>

                <section className="text-center mt-20">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold tracking-tight mb-4">
                        Your Turn to Make a Move
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                        The path is clear. The tools are ready. The only variable is you. Stop being a pawn in someone else's game.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/apply">
                            Start the Transformation <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </section>
            </div>
        </div>
    );
}

    