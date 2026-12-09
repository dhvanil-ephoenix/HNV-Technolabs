"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

const deletionReasons = [
  "No longer using the app",
  "Privacy concerns",
  "Found an alternative app",
  "App does not meet my needs",
  "Technical issues or bugs",
  "Subscription cost",
  "Other",
] as const;

export default function DeleteAccountPage() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !reason || !confirmed) return;

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/fotoyan/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, reason, description }),
      });

      const data = await res.json();

      if (data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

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
              Delete Your Account
            </h1>
            <p className="mt-4 text-md font-light text-text-secondary">
              Effective Date: 3rd April, 2026
            </p>
            <p className="mt-2 text-sm font-light text-text-tertiary">
              App: Fotoyan - AI Photo Editor & Creator
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-10 md:pb-14 lg:pb-28">
        <div className="mx-auto max-w-[38.75rem] px-4 lg:px-0 space-y-10">

          {/* ── Success State ── */}
          {isSuccess ? (
            <div className="flex flex-col items-center text-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 ring-8 ring-green-50">
                <CheckCircle className="size-10 text-green-500" strokeWidth={1.5} />
              </div>
              <div className="space-y-2">
                <h2 className="text-display-xs font-medium text-text-primary -tracking-[0.5px]">
                  Request Submitted Successfully
                </h2>
                <p className="text-md font-light text-text-secondary leading-relaxed max-w-sm mx-auto">
                  We&#39;ve received your account deletion request and sent you a confirmation email at{" "}
                  <span className="font-medium text-text-primary">{email}</span>.
                  Your account will be deleted within{" "}
                  <strong className="font-semibold text-text-primary">7 business days</strong>.
                </p>
              </div>
              <div className="rounded-xl bg-background-secondary w-full p-5 text-sm font-light text-text-secondary leading-relaxed text-left space-y-1 mt-8">
                <p className="font-medium text-text-primary mb-2">What happens next?</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Our team will review your request</li>
                  <li>Your data will be permanently deleted</li>
                  <li>You&#39;ll receive a final confirmation email once completed</li>
                  <li>Contact us to cancel before processing is complete</li>
                </ul>
              </div>
              <p className="text-sm font-light text-text-secondary">
                Questions?{" "}
                <a href="mailto:support@hnvtechnolabs.com" className="text-primary-dark hover:underline font-medium">
                  support@hnvtechnolabs.com
                </a>
              </p>
            </div>
          ) : (
            <>
          <div className="rounded-xl bg-background-secondary p-5">
            <h2 className="text-lg font-medium text-text-primary mb-3">
              What data will be deleted
            </h2>
            <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
              <li>Your account and profile information</li>
              <li>All uploaded images and media files</li>
              <li>AI prompts and generated outputs</li>
              <li>App preferences and settings</li>
              <li>Subscription and billing history</li>
            </ul>
          </div>

          <div className="rounded-xl bg-background-secondary p-5">
            <h2 className="text-lg font-medium text-text-primary mb-3">
              What data may be retained
            </h2>
            <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
              Certain data may be retained as required by law or for legitimate purposes:
            </p>
            <ul className="list-disc list-inside space-y-1 text-md font-light text-text-secondary leading-relaxed ml-4">
              <li>Legal and compliance logs</li>
              <li>Anonymized analytics data</li>
              <li>Records required for dispute resolution</li>
            </ul>
            <p className="text-md font-light text-text-secondary leading-relaxed mt-3">
              Retained data is stripped of personal identifiers and used only for legal compliance.
            </p>
          </div>

          <div className="rounded-xl bg-background-secondary p-5">
            <h2 className="text-lg font-medium text-text-primary mb-3">
              Processing time
            </h2>
            <p className="text-md font-light text-text-secondary leading-relaxed">
              Your account will be deleted within <strong className="font-medium text-text-primary">7 days</strong> of receiving your request. You will receive a confirmation email once the deletion is complete.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-lg font-medium text-text-primary">
              Request Account Deletion
            </h2>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-text-primary mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full rounded-lg border border-border-secondary bg-background-secondary px-4 py-3 text-md font-light text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent transition-all duration-200"
              />
              <p className="mt-2 text-sm font-light text-text-tertiary">
                Enter the email address associated with your Fotoyan account
              </p>
            </div>

            <div>
              <label
                htmlFor="reason"
                className="block text-sm font-medium text-text-primary mb-2"
              >
                Reason for Deletion
              </label>
              <div className="relative">
                <select
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  className="peer w-full rounded-lg border border-border-secondary bg-background-secondary px-4 py-3 pr-10 text-md font-light text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select a reason
                  </option>
                  {deletionReasons.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-5 text-text-tertiary transition-transform duration-300 ease-out peer-focus:rotate-180"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>

            {reason === "Other" && (
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Please describe your reason
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us more about your experience..."
                  rows={4}
                  className="w-full rounded-lg border border-border-secondary bg-background-secondary px-4 py-3 text-md font-light text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent transition-all duration-200 resize-none"
                />
              </div>
            )}

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="confirm"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                required
                className="mt-1 size-4 rounded border-border-secondary text-primary-dark focus:ring-primary-dark cursor-pointer"
              />
              <label
                htmlFor="confirm"
                className="text-md font-light text-text-secondary leading-relaxed cursor-pointer"
              >
                I understand this will permanently delete my account and all
                associated data. This action cannot be undone.
              </label>
            </div>

            {/* Error message */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
                <p className="text-sm font-medium text-red-700">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={!email || !reason || !confirmed || isLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-all duration-300 focus-visible:outline-0 border border-transparent text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-600 shadow-sm"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Submitting Request...
                </>
              ) : (
                "Delete My Account"
              )}
            </button>
          </form>

          <div className="border-t border-border-secondary pt-8">
            <h2 className="text-lg font-medium text-text-primary mb-3">
              Need help?
            </h2>
            <p className="text-md font-light text-text-secondary leading-relaxed mb-2">
              If you have any issues or questions about account deletion, contact us:
            </p>
            <p className="text-md font-light text-text-secondary leading-relaxed">
              Email: <a href="mailto:support@hnvtechnolabs.com" className="text-primary-dark hover:underline">support@hnvtechnolabs.com</a>
            </p>
          </div>
          </>
          )}
        </div>
      </section>
    </main>
  );
}
