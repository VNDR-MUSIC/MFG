import { AppLayout } from "@/components/layout/AppLayout";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <section className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <ShieldCheck className="h-10 w-10" /> Privacy Policy
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Your privacy is important to us. This policy explains how we handle your personal information.
          </p>
          <p className="text-sm text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString()}</p>
        </section>

        <ScrollArea className="h-[60vh] w-full rounded-md border border-border bg-card p-6 shadow-lg">
          <div className="prose prose-invert max-w-none text-foreground">
            <h2 className="font-headline text-2xl text-primary">1. Information We Collect</h2>
            <p>We collect information you provide directly to us when you create an account, submit songs, provide feedback, or communicate with us. This may include:</p>
            <ul>
              <li>Contact Information: Name, email address, etc.</li>
              <li>Profile Information: Musical preferences, demographic data (optional).</li>
              <li>User Content: Songs, lyrics, feedback, and other content you submit.</li>
              <li>Usage Information: How you interact with our Service, IP address, browser type, device information.</li>
            </ul>

            <h2 className="font-headline text-2xl text-primary mt-6">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, maintain, and improve our Service.</li>
              <li>Process your song submissions and deliver feedback.</li>
              <li>Personalize your experience.</li>
              <li>Communicate with you, including sending service updates and promotional messages (with your consent).</li>
              <li>Ensure the security of our platform.</li>
              <li>Comply with legal obligations.</li>
            </ul>
            
            <h2 className="font-headline text-2xl text-primary mt-6">3. Sharing Your Information</h2>
            <p>We do not sell your personal information. We may share your information in the following circumstances:</p>
            <ul>
              <li>With listeners on our panel for the purpose of reviewing your songs (anonymized where appropriate).</li>
              <li>With service providers who assist us in operating our Service (e.g., cloud hosting, payment processors), under confidentiality agreements.</li>
              <li>If required by law or to protect the rights, property, or safety of SongSmith Analytics, our users, or others.</li>
              <li>In connection with a merger, acquisition, or sale of assets.</li>
            </ul>

            <h2 className="font-headline text-2xl text-primary mt-6">4. Data Security</h2>
            <p>We implement reasonable security measures to protect your information from unauthorized access, alteration, disclosure, or destruction. However, no internet-based service can be 100% secure.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">5. Your Choices and Rights</h2>
            <p>You may access, update, or delete your account information through your dashboard settings. You may also have other rights depending on your location, such as the right to opt-out of certain data uses.</p>
            <p>You can unsubscribe from promotional emails by following the instructions in those emails.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">6. Cookies and Tracking Technologies</h2>
            <p>We use cookies and similar technologies to operate and improve our Service, understand usage, and personalize content. You can manage your cookie preferences through your browser settings.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">7. Children's Privacy</h2>
            <p>Our Service is not intended for children under the age of 13 (or a higher age threshold if applicable in your jurisdiction). We do not knowingly collect personal information from children.</p>
            
            <h2 className="font-headline text-2xl text-primary mt-6">8. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on our website and updating the "Last Updated" date.</p>

            <h2 className="font-headline text-2xl text-primary mt-6">9. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please <a href="/contact" className="text-accent hover:underline">contact us</a>.</p>
          </div>
        </ScrollArea>
      </div>
    </AppLayout>
  );
}
