"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { replaceImageWithAi } from './actions';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


type FormValues = {
  prompt: string;
};

export default function ImageReferencePage() {
  const [images, setImages] = useState(PlaceHolderImages);
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
  const { toast } = useToast();
  const { register, handleSubmit, getValues } = useForm<FormValues>();

  const handleGenerate = async (id: string) => {
    const prompt = getValues(`prompt-${id}` as any);
    if (!prompt) {
        toast({
            title: "Prompt is missing",
            description: "Please enter a prompt to generate an image.",
            variant: "destructive"
        });
        return;
    }

    setLoadingStates(prev => ({ ...prev, [id]: true }));

    const result = await replaceImageWithAi(id, prompt);

    if (result.success) {
      toast({
        title: "Image Generated Successfully",
        description: `The image for ${id} has been updated. Refresh may be needed.`,
      });
      // This is a bit of a hack to force a re-render with the new image.
      // A full page reload is more reliable due to Next.js caching.
      window.location.reload();
    } else {
      toast({
        title: "Image Generation Failed",
        description: result.message,
        variant: "destructive",
      });
    }

    setLoadingStates(prev => ({ ...prev, [id]: false }));
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          AI Image Reference Tool
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          A temporary page to view and replace all placeholder images used across the site using AI.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
        {images.map((img) => (
          <Card key={img.id} className="overflow-hidden flex flex-col">
            <CardHeader>
                <Badge variant="secondary" className="mb-2 w-fit">{img.id}</Badge>
                <CardTitle className="text-lg font-semibold leading-tight">{img.imageHint}</CardTitle>
                <CardDescription className="text-xs">{img.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow">
              <div className="relative aspect-video w-full">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  unoptimized // Important for base64 data URIs
                  key={img.imageUrl} // Force re-render on URL change
                  fill
                  className="object-cover rounded-md"
                  data-ai-hint={img.imageHint}
                />
                 {loadingStates[img.id] && (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-2">
                        <Loader2 className="w-8 h-8 animate-spin text-white"/>
                        <p className="text-white text-sm">Generating new image...</p>
                    </div>
                )}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); handleGenerate(img.id); }} className="mt-4 space-y-2 flex-grow flex flex-col">
                 <div className="flex-grow">
                    <Input
                      {...register(`prompt-${img.id}` as any, {value: img.imageHint})}
                      placeholder="Enter a new image prompt"
                      disabled={loadingStates[img.id]}
                    />
                 </div>
                <Button type="submit" disabled={loadingStates[img.id]}>
                  {loadingStates[img.id] ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate & Replace
                </Button>
              </form>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
