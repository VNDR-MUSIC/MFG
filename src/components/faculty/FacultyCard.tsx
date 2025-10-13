
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Globe, Instagram } from "lucide-react";

interface FacultyCardProps {
  name: string;
  title: string;
  expertise: string;
  bio: string;
  imageUrl: string;
  imageHint: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    website?: string;
    instagram?: string;
  };
}

export default function FacultyCard({ name, title, expertise, bio, imageUrl, imageHint, social }: FacultyCardProps) {
  return (
    <div className="animated-gradient-border group">
        <Card className="h-full bg-card/80 backdrop-blur-sm flex flex-col text-center">
            <CardHeader className="items-center">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary/50 group-hover:border-primary transition-colors">
                    <Image
                        src={imageUrl}
                        alt={`Headshot of ${name}`}
                        fill
                        className="object-cover"
                        data-ai-hint={imageHint}
                    />
                </div>
                <CardTitle className="font-headline text-2xl mt-4">{name}</CardTitle>
                <CardDescription className="text-primary">{title}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
                <p className="text-sm text-muted-foreground flex-grow">{bio}</p>
                {social && (
                    <div className="flex justify-center gap-2 mt-6">
                        {social.twitter && <Button asChild variant="ghost" size="icon"><a href={social.twitter} target="_blank" rel="noopener noreferrer"><Twitter className="w-5 h-5" /></a></Button>}
                        {social.linkedin && <Button asChild variant="ghost" size="icon"><a href={social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" /></a></Button>}
                        {social.instagram && <Button asChild variant="ghost" size="icon"><a href={social.instagram} target="_blank" rel="noopener noreferrer"><Instagram className="w-5 h-5" /></a></Button>}
                        {social.website && <Button asChild variant="ghost" size="icon"><a href={social.website} target="_blank" rel="noopener noreferrer"><Globe className="w-5 h-5" /></a></Button>}
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
  );
}
