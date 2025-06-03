
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { Mail, User, MessageSquare } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission logic (e.g., send email via a backend function)
    console.log('Contact form submitted:', { name, email, subject, message });
    alert('Thank you for your message! We will get back to you soon.');
    // Reset form
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <AppLayout>
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have questions about our services, partnerships, or just want to say hello? 
            Fill out the form, and our team will get back to you as soon as possible.
          </p>
          <div className="space-y-4 text-muted-foreground">
            <p><strong>Support Hours:</strong> Monday - Friday, 9 AM - 5 PM (EST)</p>
            <p><strong>Email:</strong> <a href="mailto:support@songsmithanalytics.com" className="text-primary hover:underline">support@songsmithanalytics.com</a></p>
            <p>For frequently asked questions, please visit our <a href="/faq" className="text-primary hover:underline">FAQ page</a>.</p>
          </div>
           <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg">
            <Image 
                src="https://placehold.co/600x400.png" 
                alt="Contact us illustration" 
                data-ai-hint="office contact"
                layout="fill"
                objectFit="cover"
            />
          </div>
        </div>

        <Card className="bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Send Us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                 <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required className="pl-10"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                 <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="pl-10"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                 <div className="relative">
                    <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="subject" type="text" placeholder="e.g., Question about Premium Plan" value={subject} onChange={(e) => setSubject(e.target.value)} required className="pl-10"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                />
              </div>
              <Button type="submit" className="w-full text-lg py-3">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
