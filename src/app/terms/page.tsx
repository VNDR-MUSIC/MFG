
import { AppLayout } from "@/components/layout/AppLayout";
import { ScrollArea } from "@/components/ui/scroll-area"; // Assuming ScrollArea exists
import { FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <section className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <FileText className="h-10 w-10" /> Terms of Service
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Please read these terms carefully before using MusicFocus.Group.
          </p>
          <p className="text-sm text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString()}</p>
        </section>

        <ScrollArea className="h-[60vh] w-full rounded-md border border-border bg-card p-6 shadow-lg">
          <div className="prose prose-invert max-w-none text-foreground">
            <h2 className="font-headline text-2xl text-primary">1. Introduction</h2>
            <p>Welcome to MusicFocus.Group ("us", "we", or "our"). These Terms of Service govern your use of our website and services (collectively, "Service"), operated by Independent Media Group (IMG). By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">2. Accounts</h2>
            <p>When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>
            <p>You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">3. Intellectual Property</h2>
            <p>The Service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of Independent Media Group and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>
            <p>By submitting content (e.g., songs, feedback) to the Service, you grant MusicFocus.Group a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and distribute such content solely for the purpose of providing and improving the Service. You retain all rights to your submitted content.</p>
            
            <h2 className="font-headline text-2xl text-primary mt-6">4. User Conduct</h2>
            <p>You agree not to use the Service:</p>
            <ul>
              <li>In any way that violates any applicable national or international law or regulation.</li>
              <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way.</li>
              <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail", "chain letter," "spam," or any other similar solicitation.</li>
              <li>To impersonate or attempt to impersonate MusicFocus.Group, an IMG employee, another user, or any other person or entity.</li>
            </ul>

            <h2 className="font-headline text-2xl text-primary mt-6">5. Termination</h2>
            <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
            <p>Upon termination, your right to use the Service will immediately cease. If you wish to terminate your account, you may simply discontinue using the Service.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">6. Limitation Of Liability</h2>
            <p>In no event shall MusicFocus.Group, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage, and even if a remedy set forth herein is found to have failed of its essential purpose.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">7. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with the laws of [Your State/Country], without regard to its conflict of law provisions.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">8. Changes To Terms</h2>
            <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.</p>
            <p>By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please stop using the Service.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">9. Contact Us</h2>
            <p>If you have any questions about these Terms, please <a href="/contact" className="text-accent hover:underline">contact us</a>.</p>
          </div>
        </ScrollArea>
      </div>
    </AppLayout>
  );
}
