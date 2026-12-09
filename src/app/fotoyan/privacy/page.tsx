import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Fotoyan | HNV Technolabs",
  description: "Privacy Policy for Fotoyan - AI Photo Editor & Creator by HNV Technolabs.",
};

export default function PrivacyPage() {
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
                Privacy Policy
              </h1>
              <p className="mt-4 text-md font-light text-text-secondary">
                Effective Date: <time dateTime="2026-04-01">1st April, 2026</time>
              </p>
              <p className="mt-2 text-md font-light text-text-secondary">
                Last Updated: <time dateTime="2026-08-14">14th August, 2026</time>
              </p>
              <p className="mt-2 text-sm font-light text-text-tertiary">
                App: Fotoyan - AI Photo Editor & Creator
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white pb-10 md:pb-14 lg:pb-28">
          <div className="mx-auto max-w-[38.75rem] px-4 lg:px-0 space-y-10">
            <div className="rounded-xl bg-background-secondary p-5">
              <p className="text-md font-light text-text-secondary leading-relaxed">
                We comply with applicable laws including:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4 mt-2">
                <li>GDPR (EU)</li>
                <li>CCPA (California)</li>
                <li>India Digital Personal Data Protection Act (DPDP), 2023</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                1. Information We Collect
              </h2>
              <h3 className="text-md font-medium text-text-primary mb-2 mt-4">
                1.1 Personal Data
              </h3>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Name (if provided)</li>
                <li>Email address</li>
                <li>Account identifiers</li>
              </ul>

              <h3 className="text-md font-medium text-text-primary mb-2 mt-4">
                1.2 User Content
              </h3>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Uploaded images</li>
                <li>AI prompts</li>
                <li>Generated outputs</li>
              </ul>

              <h3 className="text-md font-medium text-text-primary mb-2 mt-4">
                1.3 Usage & Device Data
              </h3>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                We collect the following via Firebase Analytics and Firebase Crashlytics:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Device type, OS, and device identifiers</li>
                <li>App interactions and usage patterns</li>
                <li>Crash logs and diagnostic data</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                2. How We Use Your Data
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                We process data to:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Provide AI image generation services</li>
                <li>Improve performance and user experience</li>
                <li>Detect fraud and misuse</li>
                <li>Ensure security and compliance</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                3. AI Processing & Third-Party Sharing
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                To generate images, your data (prompts and images) is shared with third-party AI service providers, including but not limited to:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>OpenAI</li>
                <li>Google</li>
                <li>xAI</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                By accepting this Privacy Policy and our Terms of Service, you agree that your prompts and photos will be sent to the third-party AI providers listed above for processing.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                4. Legal Basis for Processing
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                Depending on jurisdiction:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Consent (primary basis)</li>
                <li>Contractual necessity</li>
                <li>Legitimate interest (security, improvements)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                5. Data Retention
              </h2>
              <ul className="list-disc list-inside space-y-2 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li><strong>Uploaded original photos:</strong> Not stored. Your original photo is transmitted to our third-party AI providers (OpenAI, Google, xAI) solely to generate your output, and is discarded immediately after processing. We do not retain a copy.</li>
                <li><strong>Generated images:</strong> Stored on our servers so you can view your generation history within the app. Retained until you delete the image, delete your account, or submit a data deletion request under Section 7.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                6. Data Sharing
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                We do NOT sell personal data. We may share data with:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>AI service providers</li>
                <li>Cloud hosting providers</li>
                <li>Legal authorities (if required)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                7. User Rights
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                Under GDPR / DPDP / CCPA, you may:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Access your data</li>
                <li>Request correction or deletion</li>
                <li>Withdraw consent</li>
                <li>Request data portability</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                Contact: <a href="mailto:support@hnvtechnolabs.com" className="text-primary-dark hover:underline">support@hnvtechnolabs.com</a>
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                8. Data Security
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                We implement reasonable technical and organizational safeguards. However, no system is 100% secure.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                9. Children's Privacy
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                We do not knowingly collect data from children under 13.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                10. International Transfers
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                Data may be processed outside your country via third-party providers.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                11. Changes to Policy
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                We may update this policy periodically.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                12. Contact
              </h2>
              <div className="text-md font-light text-text-secondary leading-relaxed space-y-1">
                <p>Email: <a href="mailto:support@hnvtechnolabs.com" className="text-primary-dark hover:underline">support@hnvtechnolabs.com</a></p>
                <p>Company: HNV Technolabs</p>
              </div>
            </div>
          </div>
        </section>
    </main>
  );
}
