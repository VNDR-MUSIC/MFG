
"use client";

import { useState, useRef, useEffect } from "react";
import { useUser, useAuth, useStorage, useFirestore } from "@/firebase";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { updateProfile } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc } from "firebase/firestore";
import { updateDocumentNonBlocking } from "@/firebase";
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
import { Loader2, Save } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ChangePasswordModal from "./ChangePasswordModal";

const profileSchema = z.object({
  displayName: z.string().min(3, { message: "Name must be at least 3 characters." }).max(50),
});

export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const storage = useStorage();
  const firestore = useFirestore();
  const router = useRouter();

  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newAvatarFile, setNewAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user?.photoURL || null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPasswordModalOpen, setPasswordModalOpen] = useState(false);

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: user?.displayName || "",
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({ displayName: user.displayName || "" });
      setAvatarPreview(user.photoURL || null);
    }
  }, [user, form]);


  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (values: z.infer<typeof profileSchema>) => {
    if (!user || !auth.currentUser) return;
    setLoading(true);
    setError(null);

    try {
      let photoURL = user.photoURL;

      if (newAvatarFile && storage) {
        const storageRef = ref(storage, `avatars/${user.uid}/${newAvatarFile.name}`);
        const snapshot = await uploadBytes(storageRef, newAvatarFile);
        photoURL = await getDownloadURL(snapshot.ref);
      }

      // Update Firebase Auth profile
      await updateProfile(auth.currentUser, {
        displayName: values.displayName,
        photoURL: photoURL || user.photoURL,
      });
      
      // Update Firestore user document
      if (firestore) {
        const userDocRef = doc(firestore, "users", user.uid);
        updateDocumentNonBlocking(userDocRef, {
          username: values.displayName,
        });
      }

      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      });
      
      setNewAvatarFile(null);
      // Manually trigger a reload of user to get fresh data from auth state
      await auth.currentUser.reload();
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
  
  if (isUserLoading) {
     return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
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
                      <Button variant="outline" className="w-full" onClick={() => setPasswordModalOpen(true)}>Change Password</Button>
                      <Button variant="destructive" className="w-full" onClick={() => router.push('/dashboard/settings/delete-account')}>Request Account Deletion</Button>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
      <ChangePasswordModal isOpen={isPasswordModalOpen} onClose={() => setPasswordModalOpen(false)} />
    </>
  );
}
