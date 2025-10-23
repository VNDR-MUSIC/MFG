
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useState } from "react";
import { Mail, User, MessageSquare, Loader2 } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import placeholderImages from "@/app/lib/placeholder-images.json";

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { officeContact } = placeholderImages;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
        toast({
            title: "Missing Information",
            description: "Please fill out all fields.",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }

    try {
      await addDoc(collection(db, "contactSubmissions"), {
        name,
        email,
        subject,
        message,
        submittedAt: serverTimestamp(),
      });
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. We will get back to you soon.",
      });
      // Reset form
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Submission Failed",
        description: "Could not send your message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary">Get in Touch</h1>
          <p className="text-base text-muted-foreground">
            Have questions about our services, partnerships, or just want to say hello? 
            Fill out the form, and our team will get back to you as soon as possible.
          </p>
          <div className="space-y-3 text-muted-foreground text-sm">
            <p><strong>Support Hours:</strong> Monday - Friday, 9 AM - 5 PM (EST)</p>
            <p><strong>Email:</strong> <a href="mailto:support@musicfocus.group" className="text-primary hover:underline">support@musicfocus.group</a></p>
            <p>For frequently asked questions, please visit our <a href="/faq" className="text-primary hover:underline">FAQ page</a>.</p>
          </div>
           <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg">
            <Image 
                src={officeContact.src}
                alt={officeContact.alt}
                data-ai-hint={officeContact.hint}
                fill
                className="object-cover"
            />
          </div>
        </div>

        <Card className="bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Send Us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full Name</Label>
                 <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required className="pl-9" disabled={isLoading}/>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address</Label>
                 <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="pl-9" disabled={isLoading}/>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="subject">Subject</Label>
                 <div className="relative">
                    <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="subject" type="text" placeholder="e.g., Question about Premium Plan" value={subject} onChange={(e) => setSubject(e.target.value)} required className="pl-9" disabled={isLoading}/>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  disabled={isLoading}
                />
              </div>
            </form>
          </CardContent>
          <CardFooter>
             <Button type="submit" form="contact-form" className="w-full text-base py-3" disabled={isLoading}>
                {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
}
