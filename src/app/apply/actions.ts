
"use server";

import { z } from 'zod';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { getSdks } from '@/firebase'; // Using admin-initialized firebase
import { initializeApp, getApp, getApps } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';

// Define the schema for the application form
const applicationSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
  referralCode: z.string().optional(),
});

// This function will run on the server
export async function submitApplication(values: z.infer<typeof applicationSchema>) {
  // Validate the input
  const validated = applicationSchema.safeParse(values);
  if (!validated.success) {
    return { success: false, message: 'Invalid data provided.' };
  }

  const { fullName, email, password, referralCode } = validated.data;
  
  try {
    // This is a server action, so we can use the client SDKs with service credentials
    const { auth, firestore } = getSdks();

    // 1. Create the user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (!user) {
        throw new Error("User creation failed.");
    }
    
    // 2. Create an application document in Firestore
    const applicationRef = doc(firestore, 'applications', user.uid);
    await setDoc(applicationRef, {
      userId: user.uid,
      fullName: fullName,
      email: email,
      status: 'pending', // All applications start as pending
      applicationDate: new Date().toISOString(),
      referralCode: referralCode || null,
    });
    
    // 3. Update the user's profile in Firestore
    const userRef = doc(firestore, 'users', user.uid);
    await setDoc(userRef, {
        id: user.uid,
        username: fullName,
        email: email,
        applicationId: applicationRef.id
    }, { merge: true });


    return { success: true, message: 'Application submitted successfully!', userId: user.uid };
  } catch (error: any) {
    console.error("Application Submission Error:", error);
    
    // Provide more specific error messages
    if (error.code === 'auth/email-already-in-use') {
      return { success: false, message: 'This email is already associated with an account. Please log in.' };
    }
    
    return { success: false, message: error.message || 'An unexpected error occurred.' };
  }
}

    