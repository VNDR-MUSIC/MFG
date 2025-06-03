import { AppLayout } from "@/components/layout/AppLayout";
import { AuthForm } from "@/components/auth/AuthForm";

export default function SignupPage() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center py-12">
        <AuthForm mode="signup" />
      </div>
    </AppLayout>
  );
}
