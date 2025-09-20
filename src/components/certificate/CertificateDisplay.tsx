"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

interface CertificateDisplayProps {
    studentName: string;
    courseName: string;
    completionDate: Date;
}

const getImageData = (id: string) => {
    const imageData = PlaceHolderImages.find(img => img.id === id);
    if (!imageData) {
        return {
            image: "https://picsum.photos/seed/placeholder/200/100",
            imageHint: "placeholder image"
        }
    }
    return {
        image: imageData.imageUrl,
        imageHint: imageData.imageHint
    }
}

export default function CertificateDisplay({ studentName, courseName, completionDate }: CertificateDisplayProps) {
    const { image: sealImage, imageHint: sealHint } = getImageData("university-seal");
    const { image: signatureImage, imageHint: signatureHint } = getImageData("signature-placeholder");

    return (
        <div className="bg-background text-foreground border-4 border-accent p-8 rounded-lg aspect-[1.414/1] flex flex-col items-center justify-center relative print:border-2 print:p-12 print:aspect-auto print:h-full print:w-full">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center z-0 opacity-5">
                 <Image src={sealImage} alt="Watermark" width={400} height={400} data-ai-hint={sealHint}/>
            </div>
            
            <div className="relative z-10 text-center w-full">
                <p className="text-lg md:text-2xl font-headline tracking-widest text-muted-foreground uppercase">Certificate of Completion</p>

                <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary my-4 md:my-8">{courseName}</h1>

                <p className="text-md md:text-xl text-muted-foreground">This certificate is proudly presented to</p>
                <p className="text-3xl md:text-5xl font-headline my-4 md:my-6">{studentName}</p>

                <p className="text-md md:text-xl text-muted-foreground">for successfully completing the course on</p>
                <p className="text-lg md:text-2xl font-semibold mt-2">{completionDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

                <div className="mt-12 md:mt-24 w-full flex justify-around items-end">
                    <div className="w-1/3 text-center">
                        <div className="relative h-12 w-full">
                            <Image src={signatureImage} alt="Signature" fill className="object-contain" data-ai-hint={signatureHint}/>
                        </div>
                        <div className="border-t border-foreground/50 mt-2 pt-2">
                            <p className="text-sm font-semibold">Jane Doe</p>
                            <p className="text-xs text-muted-foreground">Lead Instructor</p>
                        </div>
                    </div>
                    <div className="w-1/4">
                         <Image src={sealImage} alt="University Seal" width={150} height={150} data-ai-hint={sealHint}/>
                    </div>
                    <div className="w-1/3 text-center">
                        <div className="relative h-12 w-full">
                            <Image src={signatureImage} alt="Signature" fill className="object-contain" data-ai-hint={signatureHint}/>
                        </div>
                        <div className="border-t border-foreground/50 mt-2 pt-2">
                             <p className="text-sm font-semibold">John Smith</p>
                            <p className="text-xs text-muted-foreground">University Chancellor</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
