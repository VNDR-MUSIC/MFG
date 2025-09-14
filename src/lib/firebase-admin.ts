
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';

let adminApp: App;

export async function initializeAdminApp() {
    if (getApps().some(app => app.name === 'admin')) {
        return getApps().find(app => app.name === 'admin')!;
    }

    const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_JSON;

    if (!serviceAccount) {
        throw new Error('The Firebase Admin SDK service account key is not set in the environment variables.');
    }

    try {
        adminApp = initializeApp({
            credential: cert(JSON.parse(serviceAccount)),
        }, 'admin');
        return adminApp;
    } catch (error: any) {
        console.error("Error initializing Firebase Admin SDK:", error);
        throw new Error(`Firebase Admin initialization failed: ${error.message}`);
    }
}
