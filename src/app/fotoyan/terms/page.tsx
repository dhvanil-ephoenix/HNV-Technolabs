import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Use - Fotoyan | HNV Technolabs",
  description: "Terms of Use for Fotoyan - AI Photo Editor & Creator by HNV Technolabs.",
};

export default function TermsPage() {
  return (
    <main className="animate-[fadeIn_0.7s_ease-out] min-h-screen">
      <section className="bg-[linear-gradient(180deg,#DDD7FE_0%,#FFF_100%)] pt-[4rem] lg:pt-[5rem] xl:pt-[4rem]">
        <div className="mx-auto max-w-[76rem] px-4 pb-[3.125rem] lg:pb-[4.625rem] xl:px-0 flex flex-col items-center">
          <div className="flex flex-col items-center justify-center mt-6 md:mt-10 mb-8">
            <Image
              src="/images/fotoyan-logo.png"
              alt="Fotoyan Logo"
              width={80}
              height={80}
              className="h-16 w-auto object-contain sm:h-20"
            />
            <p className="mt-4 text-center text-lg font-medium tracking-tight text-text-primary md:text-xl">
              Fotoyan - AI Photo Editor & Creator
            </p>
          </div>
          <div className="mx-auto max-w-[38.75rem] text-center mt-6">
            <h1 className="text-display-sm -tracking-[0.96px] text-text-primary lg:text-display-lg">
                Terms of Use
              </h1>
              <p className="mt-4 text-md font-light text-text-secondary">
                Effective Date: <time dateTime="2026-04-01">1st April, 2026</time>
              </p>
              <p className="mt-2 text-md font-light text-text-secondary">
                Last Updated: <time dateTime="2026-08-14">14th August, 2026</time>
              </p>
              <p className="mt-2 text-sm font-light text-text-tertiary">
                App: Fotoyan - AI Photo Editor & Creator · Company: HNV Technolabs
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white pb-10 md:pb-14 lg:pb-28">
          <div className="mx-auto max-w-[38.75rem] px-4 lg:px-0 space-y-10">
            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                1. Acceptance of Terms
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                By accessing or using Fotoyan ("App", "Service"), you agree to be bound by these Terms. If you do not agree, you must not use the App.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                2. Eligibility
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                You must be at least 13 years old or the minimum legal age in your jurisdiction.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                3. Description of Services
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-3">
                Fotoyan provides:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>AI-based image generation from text prompts</li>
                <li>Photo editing and enhancement tools</li>
                <li>Access to multiple AI models via third-party providers</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                We reserve the right to modify or discontinue features at any time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                4. AI-Generated Content & Ownership
              </h2>
              <h3 className="text-md font-medium text-text-primary mb-2 mt-4">
                4.1 User Ownership
              </h3>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                You own the images you generate through Fotoyan, subject to the underlying rights of any third-party content you upload and the terms of the AI providers listed in 4.3.
              </p>

              <h3 className="text-md font-medium text-text-primary mb-2 mt-4">
                4.2 Platform Rights
              </h3>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                You grant Fotoyan a limited, non-exclusive license to:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4 mt-2">
                <li>Process your content to provide services</li>
                <li>Improve system performance and safety (unless you opt-out, where applicable)</li>
              </ul>

              <h3 className="text-md font-medium text-text-primary mb-2 mt-4">
                4.3 Third-Party AI Providers
              </h3>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                AI outputs are generated using third-party services such as:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>OpenAI (ChatGPT / DALL·E)</li>
                <li>Google (Gemini)</li>
                <li>xAI (Grok)</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-2">
                Your use is also subject to their respective terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                5. AI Limitations & Disclaimer
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                You acknowledge that AI-generated content:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>May be inaccurate, misleading, or incomplete</li>
                <li>May unintentionally resemble existing copyrighted works</li>
                <li>Should not be relied upon for legal, medical, or professional advice</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                All outputs are provided "as is" without warranties of any kind.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                6. Prohibited Use
              </h2>
              <ul className="list-disc list-inside space-y-2 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Generate NSFW, sexually explicit, or non-consensual intimate imagery of any person — this is prohibited without exception.</li>
                <li>Upload or generate content depicting any real, identifiable person without their consent.</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                <strong>Reporting:</strong> If you believe content generated through Fotoyan violates these Terms or depicts you or another person without consent, report it to <a href="mailto:support@hnvtechnolabs.com" className="text-primary-dark hover:underline">support@hnvtechnolabs.com</a>. We will review and remove violating content and may suspend the responsible account.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                7. Third-Party Services
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                We are not responsible for:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Downtime or failures of AI providers</li>
                <li>Content generated by third-party APIs</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                8. Termination
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                We may suspend or terminate your access if:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>You violate these Terms</li>
                <li>You misuse the platform</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                9. Limitation of Liability
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                To the maximum extent permitted by law:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Fotoyan is not liable for indirect, incidental, or consequential damages</li>
                <li>Liability is limited to the amount paid by you (if any)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                10. Indemnification
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                You agree to indemnify and hold harmless Fotoyan from claims arising from your content and your misuse of the App.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                11. Changes to Terms
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                We may update these Terms periodically. Continued use constitutes acceptance.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                12. Governing Law
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                These Terms are governed by the laws of India, with jurisdiction in Gujarat.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                13. Contact
              </h2>
              <div className="text-md font-light text-text-secondary leading-relaxed space-y-1">
                <p>Email: <a href="mailto:support@hnvtechnolabs.com" className="text-primary-dark hover:underline">support@hnvtechnolabs.com</a></p>
                <p>Company: HNV Technolabs</p>
                <p>Location: India</p>
              </div>
            </div>
          </div>
        </section>
    </main>
  );
}
