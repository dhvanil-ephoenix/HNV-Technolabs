import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="mx-auto max-w-[76rem] px-4 py-10 md:py-14 lg:py-28 xl:px-0">
      <AnimateOnScroll>
        <div className="relative overflow-hidden rounded-3xl bg-text-primary px-6 py-14 text-center md:px-10 lg:rounded-[32px] lg:py-20">
          <div className="relative z-10">
            <h2 className="mx-auto max-w-[38.75rem] text-display-sm -tracking-[0.96px] text-white lg:text-display-lg">
              Ready to build your next mobile app?
            </h2>
            <p className="mx-auto mt-4 max-w-[29.375rem] text-md font-light text-gray-400">
              Tell us about your project and get a free consultation and
              detailed quote from our team within 24 hours.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/20 bg-white px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] text-text-primary shadow-none transition-colors duration-300 hover:bg-gray-100 focus-visible:outline-0"
                href="mailto:info@hnvtechnolabs.com"
              >
                <Mail className="size-4" aria-hidden="true" />
                info@hnvtechnolabs.com
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#A6A6A6] bg-transparent px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] text-white shadow-none transition-colors duration-300 hover:bg-white/10 focus-visible:outline-0"
                href="tel:+919924274295"
              >
                <Phone className="size-4" aria-hidden="true" />
                +91 99242 74295
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Image
            alt=""
            role="presentation"
            aria-hidden={true}
            loading="lazy"
            fill
            unoptimized
            className="absolute inset-0 z-0 object-cover"
            src="/images/bg-gradient.svg"
          />
        </div>
      </AnimateOnScroll>
    </section>
  );
}
