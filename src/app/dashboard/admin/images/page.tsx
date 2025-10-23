
'use client';

import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { AlertTriangle, ImageIcon, Info, Loader2, Save } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

type ImageEntry = {
    src: string;
    width: number;
    height: number;
    alt: string;
    hint: string;
};

type ImageData = Record<string, ImageEntry>;

export default function ImageManagementPage() {
    const { currentUser, userRole, loading: authLoading } = useAuth();
    const [images, setImages] = useState<ImageData>(placeholderImages);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    const handleInputChange = (key: string, field: keyof ImageEntry, value: string | number) => {
        setImages(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                [field]: value
            }
        }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        // In a real application, this would be a server action that writes to the JSON file.
        // For now, we'll simulate a save and show a toast.
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log("Saving new image data:", JSON.stringify(images, null, 2));
        toast({
            title: "Changes Saved (Simulated)",
            description: "In a real app, this would update the JSON file on the server.",
        });
        setIsSaving(false);
    };

    if (authLoading) {
        return <AppLayout><div className="flex justify-center items-center h-[60vh]"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div></AppLayout>;
    }
    
    if (userRole !== 'admin') {
        return (
        <AppLayout>
            <div className="text-center py-10">
                <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
                <h1 className="font-headline text-xl font-bold text-destructive mb-3">Access Denied</h1>
                <p className="text-muted-foreground mb-6 text-sm">You do not have permission to view this page.</p>
                <Button asChild variant="outline"><Link href="/dashboard/neutral">Back to Dashboard</Link></Button>
            </div>
        </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="space-y-8">
                 <Button asChild variant="outline" size="sm" className="mb-4">
                    <Link href="/dashboard/admin">← Back to Admin Dashboard</Link>
                </Button>
                <section>
                    <h1 className="font-headline text-3xl font-bold text-primary mb-2 flex items-center gap-3">
                        <ImageIcon /> Image Management
                    </h1>
                    <p className="text-muted-foreground text-base">Edit sitewide placeholder images from a central location.</p>
                </section>
                
                 <Alert variant="default">
                    <Info className="h-4 w-4 text-accent" />
                    <AlertTitle>Developer Note</AlertTitle>
                    <AlertDescription>
                        This is a client-side interface for demonstration. Saving changes is simulated and does not persist. A server action would be required to write changes to the file system.
                    </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.entries(images).map(([key, image]) => (
                        <Card key={key} className="bg-card/80">
                            <CardHeader>
                                <CardTitle className="capitalize font-headline">{key.replace(/([A-Z])/g, ' $1')}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="aspect-video relative rounded-md overflow-hidden border">
                                    <Image src={image.src} alt={image.alt} fill className="object-cover"/>
                                </div>
                                <div className="space-y-2">
                                     <div>
                                        <Label htmlFor={`${key}-src`} className="text-xs">Image URL</Label>
                                        <Input id={`${key}-src`} value={image.src} onChange={(e) => handleInputChange(key, 'src', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label htmlFor={`${key}-alt`} className="text-xs">Alt Text</Label>
                                        <Input id={`${key}-alt`} value={image.alt} onChange={(e) => handleInputChange(key, 'alt', e.target.value)} />
                                    </div>
                                    <div>
                                        <Label htmlFor={`${key}-hint`} className="text-xs">AI Hint</Label>
                                        <Input id={`${key}-hint`} value={image.hint} onChange={(e) => handleInputChange(key, 'hint', e.target.value)} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="flex justify-end mt-8">
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4"/>Save All Changes</>}
                    </Button>
                </div>
            </div>
        </AppLayout>
    );
}
