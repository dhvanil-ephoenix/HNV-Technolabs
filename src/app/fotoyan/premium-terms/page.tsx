import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Premium Subscription Terms - Fotoyan | HNV Technolabs",
  description: "Premium Subscription Terms for Fotoyan - AI Photo Editor & Creator by HNV Technolabs.",
};

export default function PremiumTermsPage() {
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
                Premium Subscription Terms
              </h1>
              <p className="mt-4 text-md font-light text-text-secondary">
                Effective Date: 1st April, 2026
              </p>
              <p className="mt-2 text-sm font-light text-text-tertiary">
                These terms apply to Fotoyan Premium subscriptions.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white pb-10 md:pb-14 lg:pb-28">
          <div className="mx-auto max-w-[38.75rem] px-4 lg:px-0 space-y-10">
            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                1. Subscription Plans
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                We offer:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Weekly</li>
                <li>Monthly</li>
                <li>Yearly</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                Prices are displayed in-app and may vary by region.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                2. Billing & Payments
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                Payments are processed via:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Apple App Store</li>
                <li>Google Play Store</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                Payment is charged upon confirmation.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                3. Auto-Renewal
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                Subscriptions renew automatically unless canceled at least 24 hours before renewal.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                4. Free Trials
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                If offered:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Automatically convert to paid subscriptions</li>
                <li>Must be canceled before trial ends to avoid charges</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                5. Fair Usage Policy (FUP)
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                While plans may be described as "Unlimited," usage is subject to fair use:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>We may limit generation frequency</li>
                <li>We may switch AI models or restrict access</li>
                <li>We may throttle usage to prevent abuse</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                This ensures platform stability and sustainable API usage.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                6. Feature Access
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                Premium may include:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Higher generation limits</li>
                <li>Faster processing</li>
                <li>Access to advanced AI models</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                Features may change at any time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                7. Cancellation
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                You can cancel via:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>App Store settings</li>
                <li>Google Play account</li>
              </ul>
              <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
                Cancellation takes effect at the end of the billing cycle.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                8. Refund Policy
              </h2>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>All purchases are handled by Apple or Google</li>
                <li>We do NOT provide direct refunds</li>
                <li>Refunds are subject to platform policies</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                9. Price Changes
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                We may update pricing with prior notice.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                10. Suspension or Termination
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
                We may suspend access if:
              </p>
              <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
                <li>Terms are violated</li>
                <li>Abuse or excessive usage is detected</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-text-primary mb-3">
                11. Contact
              </h2>
              <p className="text-md font-light text-text-secondary leading-relaxed">
                Email: <a href="mailto:support@hnvtechnolabs.com" className="text-primary-dark hover:underline">support@hnvtechnolabs.com</a>
              </p>
            </div>
          </div>
        </section>
    </main>
  );
}
