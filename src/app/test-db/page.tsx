
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, Loader2 } from "lucide-react";
import { initializeAdminApp } from '@/lib/firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';
import { Suspense } from "react";

async function testDatabaseConnection() {
  try {
    const adminApp = await initializeAdminApp();
    const firestore = getFirestore(adminApp);
    
    const usersCollection = firestore.collection('users');
    const snapshot = await usersCollection.limit(5).get();
    
    if (snapshot.empty) {
      return { 
        success: true, 
        message: "Connection successful, but the 'users' collection is empty. This is expected if you haven't had any signups yet.",
        data: [] 
      };
    }
    
    const users = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        uid: doc.id,
        email: data.email || 'No email',
        role: data.role || 'No role set'
      };
    });

    return { 
      success: true, 
      message: `Successfully connected to Firestore and fetched ${users.length} user(s).`,
      data: users
    };
  } catch (error: any) {
    return { 
      success: false, 
      message: "Failed to connect to Firestore.",
      error: error.message 
    };
  }
}

async function ConnectionStatus() {
    const result = await testDatabaseConnection();

    return (
         <Card className={result.success ? "border-green-500/50" : "border-destructive/50"}>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    {result.success ? <CheckCircle className="text-green-500" /> : <AlertTriangle className="text-destructive" />}
                    Database Connection Test
                </CardTitle>
                <CardDescription>
                    This page attempts to connect to your Cloud Firestore database and read a few records.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className={`p-4 rounded-md ${result.success ? 'bg-green-500/10' : 'bg-destructive/10'}`}>
                    <h3 className="font-semibold mb-2">Result:</h3>
                    <p className={result.success ? 'text-green-300' : 'text-destructive-foreground'}>{result.message}</p>
                </div>

                {result.error && (
                    <div className="mt-4 p-4 rounded-md bg-muted">
                        <h3 className="font-semibold mb-2">Error Details:</h3>
                        <pre className="text-xs whitespace-pre-wrap font-mono">{result.error}</pre>
                        <p className="text-xs mt-2 text-muted-foreground">
                            <strong>Troubleshooting Tip:</strong> Ensure your `FIREBASE_SERVICE_ACCOUNT_KEY_JSON` environment variable is correctly set up in your hosting environment.
                        </p>
                    </div>
                )}

                {result.data && result.data.length > 0 && (
                     <div className="mt-4">
                        <h3 className="font-semibold mb-2">Sample Data Fetched:</h3>
                        <div className="p-4 rounded-md bg-muted text-xs space-y-2">
                            {result.data.map(user => (
                                <div key={user.uid}>
                                    <p><span className="font-semibold">UID:</span> {user.uid}</p>
                                    <p><span className="font-semibold">Email:</span> {user.email}</p>
                                    <p><span className="font-semibold">Role:</span> {user.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export default function TestDbPage() {
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <Suspense fallback={
            <div className="flex items-center justify-center h-64">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Running connection test...</p>
            </div>
        }>
            <ConnectionStatus />
        </Suspense>
      </div>
    </AppLayout>
  );
}
