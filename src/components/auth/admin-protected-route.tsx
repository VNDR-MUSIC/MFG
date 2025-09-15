"use client";

import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { ADMIN_EMAILS } from "@/lib/admins";

const AdminProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const router = useRouter();

  const isUserAdmin = user && ADMIN_EMAILS.includes(user.email || '');

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login");
      } else if (!isUserAdmin) {
        router.push("/dashboard"); // Redirect non-admins to student dashboard
      }
    }
  }, [user, loading, router, isUserAdmin]);

  if (loading || !user || !isUserAdmin) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return <>{children}</>;
};

export default AdminProtectedRoute;
