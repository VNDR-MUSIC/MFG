
'use server';

import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeAdminApp } from './firebase-admin';

// Helper function to verify if the caller is an admin
async function verifyAdmin(callerId: string | undefined): Promise<void> {
    if (!callerId) {
        throw new Error('Authentication required.');
    }
    const adminApp = await initializeAdminApp();
    const firestore = getFirestore(adminApp);
    const userDoc = await firestore.collection('users').doc(callerId).get();
    if (!userDoc.exists() || userDoc.data()?.role !== 'admin') {
        throw new Error('You do not have permission to perform this action.');
    }
}


export async function getAllUsers(callerId: string | undefined) {
    await verifyAdmin(callerId);
    const adminApp = await initializeAdminApp();
    const auth = getAuth(adminApp);
    const firestore = getFirestore(adminApp);

    const listUsersResult = await auth.listUsers(1000); // Fetches up to 1000 users
    const users = await Promise.all(
        listUsersResult.users.map(async (userRecord) => {
            const userDoc = await firestore.collection('users').doc(userRecord.uid).get();
            const role = userDoc.exists() ? userDoc.data()?.role : 'unknown';
            return {
                uid: userRecord.uid,
                email: userRecord.email,
                displayName: userRecord.displayName,
                disabled: userRecord.disabled,
                creationTime: userRecord.metadata.creationTime,
                lastSignInTime: userRecord.metadata.lastSignInTime,
                role: role,
            };
        })
    );
    return users;
}

export async function toggleUserSuspension(uid: string, disabled: boolean, callerId: string | undefined) {
    await verifyAdmin(callerId);
    const adminApp = await initializeAdminApp();
    const auth = getAuth(adminApp);
    await auth.updateUser(uid, { disabled });
    return { success: true, message: `User ${disabled ? 'suspended' : 're-enabled'}.` };
}

export async function deleteUserAccount(uid: string, callerId: string | undefined) {
    await verifyAdmin(callerId);
    const adminApp = await initializeAdminApp();
    const auth = getAuth(adminApp);
    const firestore = getFirestore(adminApp);
    
    // This is a simplified deletion. A production app should handle this
    // in a more robust way, possibly with a Cloud Function to cascade deletes.
    const batch = firestore.batch();
    
    // Delete user doc
    const userDocRef = firestore.collection('users').doc(uid);
    batch.delete(userDocRef);

    // Delete user preferences
    const prefDocRef = firestore.collection('userPreferences').doc(uid);
    batch.delete(prefDocRef);
    
    await batch.commit();
    
    // Delete user from Auth (this triggers some deletions, but not all Firestore data)
    await auth.deleteUser(uid);
    
    return { success: true, message: 'User account and associated data deleted.' };
}
