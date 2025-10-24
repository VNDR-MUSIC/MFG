
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { submitDeletionRequest } from "./actions";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, ArrowLeft } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import Link from "next/link";

const deletionSchema = z.object({
  reason: z.string().min(20, { message: "Please provide a reason of at least 20 characters." }).max(1000),
  confirmText: z.string().refine(val => val === "DELETE MY ACCOUNT", {
    message: "You must type 'DELETE MY ACCOUNT' to confirm.",
  }),
});

export default function DeleteAccountPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useUser();

  const form = useForm<z.infer<typeof deletionSchema>>({
    resolver: zodResolver(deletionSchema),
    defaultValues: {
      reason: "",
      confirmText: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof deletionSchema>) => {
    if (!user) {
        toast({ title: "Not Authenticated", description: "You must be logged in to perform this action.", variant: "destructive"});
        return;
    }
    setLoading(true);
    try {
      const result = await submitDeletionRequest({
          userId: user.uid,
          email: user.email!,
          reason: values.reason,
      });
      if (result.success) {
        setSubmitted(true);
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
        <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-10rem)]">
            <Card className="max-w-xl text-center">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Request Received</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Thank you. We have received your account deletion request. An administrator will review it and contact you via email within 3-5 business days to finalize the process. Your account remains active until then.
                    </p>
                </CardContent>
                <CardFooter>
                    <Button onClick={() => router.push('/dashboard')} className="w-full">
                        Back to Dashboard
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <Button variant="ghost" asChild>
                    <Link href="/dashboard/settings">
                        <ArrowLeft className="mr-2" /> Back to Settings
                    </Link>
                </Button>
            </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">Request Account Deletion</CardTitle>
              <CardDescription>
                We're sorry to see you go. Please complete the form below to initiate the account deletion process.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="destructive" className="mb-6">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>This is a permanent action.</AlertTitle>
                <AlertDescription>
                  Submitting this form will start the process to permanently delete your account and all associated data. An administrator will contact you to confirm before any data is removed.
                </AlertDescription>
              </Alert>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reason for leaving (optional but appreciated)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Your feedback helps us improve..."
                            className="min-h-[150px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="confirmText"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm Deletion</FormLabel>
                        <FormControl>
                          <input type="text" {...field} className="w-full p-2 border rounded-md bg-transparent" />
                        </FormControl>
                        <FormDescription>
                          To confirm, please type exactly: <strong className="text-destructive">DELETE MY ACCOUNT</strong>
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" variant="destructive" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Send className="mr-2"/>
                    Submit Deletion Request
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
