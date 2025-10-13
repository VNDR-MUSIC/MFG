
"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";
import { submitApplication } from "./actions";
import Confetti from "@/components/ui/confetti";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { initiateEmailSignIn } from "@/firebase/non-blocking-login";
import { useAuth } from "@/firebase";


const applicationSchema = z.object({
  fullName: z.string().min(3, { message: "Full name must be at least 3 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
  referralCode: z.string().optional(),
});

export default function ApplyPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();

  const form = useForm<z.infer<typeof applicationSchema>>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      referralCode: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof applicationSchema>) => {
    setLoading(true);
    try {
      const result = await submitApplication(values);
      if (result.success) {
        toast({
          title: "Application Submitted",
          description: "Thank you! We have received your application and will review it shortly.",
        });
        // Non-blocking sign-in to get the user into their dashboard immediately
        if(auth) {
            initiateEmailSignIn(auth, values.email, values.password);
        }
        setSubmitted(true);
        // We can sign the user in here or redirect them
        router.push("/dashboard");
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast({
        title: "Submission Error",
        description: error.message || "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  
  if (submitted) {
    return (
        <div className="relative flex items-center justify-center min-h-[calc(100vh-3.5rem)] w-full">
            <Confetti run={submitted} />
            <Image
                src="https://picsum.photos/seed/thank-you/1920/1080"
                alt="Abstract background"
                fill
                className="object-cover"
                data-ai-hint="abstract background"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 w-full max-w-md px-4 text-center">
                <Card className="bg-card/90 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-3xl font-headline">Application Received</CardTitle>
                        <CardDescription>
                           Welcome to the first day of the rest of your career.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-6">
                            Your application is now under review. You now have provisional access to the student dashboard while we process your submission.
                        </p>
                        <Button onClick={() => router.push('/dashboard')}>
                            Go to Your Dashboard
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
  }

  return (
    <div className="relative flex items-center justify-center min-h-[calc(100vh-3.5rem)] w-full p-4">
      <Image
        src="https://picsum.photos/seed/apply/1920/1080"
        alt="A person working on music"
        fill
        className="object-cover"
        data-ai-hint="music production"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full max-w-xl">
        <Card className="bg-card/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">University Application</CardTitle>
            <CardDescription>
              This is your first step towards taking control. Complete the form below to be considered for our next cohort.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your legal name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="you@example.com" {...field} />
                      </FormControl>
                      <FormDescription>
                        This will be used for all official communication.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="Create a secure password" {...field} />
                      </FormControl>
                      <FormDescription>
                        Minimum 8 characters. You'll use this to access your dashboard.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Collapsible>
                    <CollapsibleTrigger asChild>
                       <button type="button" className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">Have a voucher or referral code?</button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="animate-in fade-in-0 slide-in-from-top-4">
                        <FormField
                        control={form.control}
                        name="referralCode"
                        render={({ field }) => (
                            <FormItem className="mt-4">
                            <FormLabel>Voucher or Invite Code</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter code if you have one" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </CollapsibleContent>
                </Collapsible>
                
                <Button type="submit" className="w-full !mt-8" disabled={loading} size="lg">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Send className="mr-2"/>
                  Submit Application
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
