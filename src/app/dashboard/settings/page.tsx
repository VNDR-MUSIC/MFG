
"use client";

import { useState, useRef } from "react";
import { useUser, useAuth } from "@/firebase";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { updateProfile } from "firebase/auth";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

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
import { Loader2, Save } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const profileSchema = z.object({
  displayName: z.string().min(3, { message: "Name must be at least 3 characters." }).max(50),
});

export default function SettingsPage() {
  const { user } = useUser();
  const auth = useAuth();
  const storage = getStorage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newAvatarFile, setNewAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user?.photoURL || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: user?.displayName || "",
    },
    values: { // Use `values` to ensure the form reflects the user's current display name
      displayName: user?.displayName || "",
    }
  });

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (values: z.infer<typeof profileSchema>) => {
    if (!user) return;
    setLoading(true);
    setError(null);

    try {
      let photoURL = user.photoURL;

      if (newAvatarFile) {
        const storageRef = ref(storage, `avatars/${user.uid}/${newAvatarFile.name}`);
        const snapshot = await uploadBytes(storageRef, newAvatarFile);
        photoURL = await getDownloadURL(snapshot.ref);
      }

      await updateProfile(user, {
        displayName: values.displayName,
        photoURL: photoURL,
      });

      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      });
      
      // Reset form state after successful submission
      setNewAvatarFile(null);
      form.reset({ displayName: values.displayName });

    } catch (error: any) {
      setError(error.message || "An unexpected error occurred.");
      toast({
        title: "Update Failed",
        description: error.message || "Could not update your profile.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  
  const getInitials = (name: string | null | undefined) => {
    if (!name) return '..';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
          Profile Settings
        </h1>
        <p className="text-lg text-muted-foreground">
          Manage your account information and preferences.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="border-border/60">
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>
                This information may be displayed on your certificates.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-4">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                   <div className="flex items-center gap-6">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={avatarPreview || ''} alt={user?.displayName || ''} />
                        <AvatarFallback className="text-3xl">{getInitials(user?.displayName)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                          Change Avatar
                        </Button>
                        <Input
                          type="file"
                          ref={fileInputRef}
                          className="hidden"
                          accept="image/png, image/jpeg, image/gif"
                          onChange={handleAvatarChange}
                        />
                        <p className="text-xs text-muted-foreground mt-2">JPG, GIF or PNG. 1MB max.</p>
                      </div>
                    </div>

                  <FormField
                    control={form.control}
                    name="displayName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Display Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" {...field} />
                        </FormControl>
                        <FormDescription>
                            This name will be used on certificates of completion.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="space-y-2">
                    <FormLabel>Email Address</FormLabel>
                    <Input type="email" value={user?.email || ""} disabled />
                     <FormDescription>
                        Your email address cannot be changed.
                    </FormDescription>
                  </div>
                  <Button type="submit" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Save className="mr-2"/>
                    Save Changes
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div>
           <Card className="border-border/60">
                <CardHeader>
                    <CardTitle>Account Security</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full" disabled>Change Password (Coming Soon)</Button>
                    <Button variant="destructive" className="w-full" disabled>Delete Account (Coming Soon)</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
