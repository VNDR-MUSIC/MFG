
"use server";

import { initializeFirebase } from "@/firebase";
import { doc, updateDoc, increment } from "firebase/firestore";

export async function addCredits(userId: string, amount: number): Promise<{ success: boolean; message: string; }> {
    if (!userId || !amount || amount <= 0) {
        return { success: false, message: "Invalid user ID or amount." };
    }

    try {
        const { firestore } = initializeFirebase();
        const userRef = doc(firestore, "users", userId);
        
        await updateDoc(userRef, {
            vsdtokens: increment(amount)
        });

        return { success: true, message: "Credits added successfully." };
    } catch (error: any) {
        console.error("Error adding credits:", error);
        return { success: false, message: error.message || "An unexpected error occurred." };
    }
}
