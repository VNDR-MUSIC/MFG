import { AppLayout } from "@/components/layout/AppLayout";
import { AuthForm } from "@/components/auth/AuthForm";

export default function LoginPage() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center py-12">
        <AuthForm mode="login" />
      </div>
    </AppLayout>
  );
}
