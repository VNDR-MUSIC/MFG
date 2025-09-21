"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ImageReferencePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Image Reference Tool
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          A temporary page to view all placeholder images used across the site. Use this as a reference for bulk AI image replacement.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {PlaceHolderImages.map((img) => (
          <Card key={img.id} className="overflow-hidden">
            <CardHeader>
                <Badge variant="secondary" className="mb-2 w-fit">{img.id}</Badge>
                <CardTitle className="text-lg font-semibold leading-tight">{img.imageHint}</CardTitle>
                <CardDescription className="text-xs">{img.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video w-full">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  fill
                  className="object-cover rounded-md"
                  data-ai-hint={img.imageHint}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
