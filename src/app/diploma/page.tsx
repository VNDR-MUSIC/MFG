
"use client";

import CertificateDisplay from "@/components/certificate/CertificateDisplay";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function DiplomaExamplePage() {
    const [completionDate, setCompletionDate] = useState<Date | null>(null);

    useEffect(() => {
        // Set the date on the client side to avoid hydration mismatch
        setCompletionDate(new Date());
    }, []);

    return (
        <div className="container mx-auto px-4 py-12">
            <section className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
                    Earn Your Credentials
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                    Upon successful completion of our intensive operations, you will be awarded an official Certificate of Completion, recognizing your mastery of the material.
                </p>
            </section>
            
            <div className="max-w-4xl mx-auto p-4 md:p-8 bg-card rounded-lg shadow-2xl">
                {completionDate ? (
                     <CertificateDisplay 
                        studentName="Alex 'Glitch' Rivera"
                        courseName="Operation: The Publisher's Gambit"
                        completionDate={completionDate}
                    />
                ) : (
                    <div className="aspect-[1.414/1] flex flex-col items-center justify-center">
                         <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    </div>
                )}
            </div>

            <section className="text-center mt-16">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold tracking-tight mb-4 text-white">
                    Ready to Earn Yours?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                    Enroll now and start your journey from artist to industry powerhouse. Your certificate is waiting.
                </p>
                <Button asChild size="lg">
                    <Link href="/membership">
                        Join the Uprising <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </section>
        </div>
    );
}
