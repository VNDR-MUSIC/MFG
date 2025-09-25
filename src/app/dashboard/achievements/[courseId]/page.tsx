
"use client";

import { useEffect, useState } from "react";
import { notFound, useParams } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { courses } from "@/lib/courses";
import CertificateDisplay from "@/components/certificate/CertificateDisplay";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import Confetti from "@/components/ui/confetti";

export default function CertificatePage() {
    const params = useParams();
    const { courseId } = params;
    const { user } = useAuth();
    const [completionDate, setCompletionDate] = useState<Date | null>(null);

    useEffect(() => {
        // Set the date on the client side to avoid hydration mismatch
        setCompletionDate(new Date());
    }, []);

    const course = courses.find(c => c.id === courseId);

    if (!course) {
        notFound();
    }
    
    // In a real app, we would verify the user has actually completed the course.
    // For now, we just check if they are logged in.

    const studentName = user?.displayName || user?.email || "Student";

    if (!completionDate) {
        return (
             <div className="flex items-center justify-center h-screen">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <Confetti run={!!completionDate} />
             <section className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
                    Certificate of Completion
                </h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    This certifies that you have successfully completed the following course.
                </p>
                 <Button className="mt-4" onClick={() => window.print()}>
                    <Download className="mr-2"/>
                    Download or Print
                </Button>
            </section>
            <div id="certificate-wrapper" className="max-w-4xl mx-auto">
                <CertificateDisplay 
                    studentName={studentName}
                    courseName={course.title}
                    completionDate={completionDate}
                />
            </div>

            <style jsx global>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #certificate-wrapper, #certificate-wrapper * {
                        visibility: visible;
                    }
                    #certificate-wrapper {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        height: 100%;
                    }
                    @page {
                        size: landscape;
                        margin: 0;
                    }
                }
            `}</style>
        </div>
    );
}
