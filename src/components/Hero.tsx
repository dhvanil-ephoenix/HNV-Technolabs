import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-[linear-gradient(180deg,#DDD7FE_0%,#FFF_100%)] bg-cover pt-[7.875rem] lg:pt-[10.375rem] xl:pt-[7.875rem]"
    >
      <div className="[background-image:url('/images/bg-gradient.svg')]">
        <div className="mx-auto flex max-w-[76rem] flex-col items-center justify-between md:flex-row">
          <div className="px-4 pb-[3.125rem] md:max-w-[25rem] lg:max-w-[33.75rem] lg:pb-[4.625rem] xl:max-w-[37.25rem] xl:px-0">
            <div className="space-y-4 text-center md:text-start">
              <span className="relative mx-auto flex w-fit animate-[fadeIn_0.7s_ease-out] items-center rounded-full border border-transparent [background:linear-gradient(transparent,transparent)_padding-box,linear-gradient(to_right,#FFFFFF,transparent)_border-box] md:mx-0">
                <span className="flex items-center justify-between gap-1 rounded-full bg-[rgba(255,255,255,0.18)] p-1 pr-3 text-sm text-text-secondary backdrop-blur-[3.65px]">
                  <span className="rounded-full bg-primary-base px-2.5 py-0.5 font-light text-text-primary">
                    New
                  </span>
                  <span className="flex items-center gap-1">
                    Android &amp; iOS Development
                  </span>
                </span>
              </span>
              <h1 className="animate-[slideInFromBottom_0.7s_ease-out_0.15s_both] text-display-md font-light -tracking-[1.2px] text-text-primary lg:text-display-lg xl:text-display-xl">
                We Build Mobile Apps That Users Love
              </h1>
              <p className="animate-[slideInFromBottom_0.7s_ease-out_0.3s_both] text-md font-light text-text-secondary">
                HNV Technolabs crafts high-performance Android and iOS
                applications - from concept to launch - with stunning UI,
                robust architecture, and a seamless user experience.
              </p>
            </div>
            <div className="mt-6 flex animate-[slideInFromBottom_0.7s_ease-out_0.5s_both] flex-col items-center gap-4 sm:flex-row md:mt-11">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 border-white/10 text-white [background:linear-gradient(180deg,rgba(255,255,255,0.16)0%,rgba(255,255,255,0)100%),#181B25] [box-shadow:0_1px_2px_0_rgba(21,14,27,0.24),_0_0_0_1px_#000] hover:bg-gray-700 w-full sm:w-auto"
                href="/#contact"
              >
                Start Your Project
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 bg-background-primary border border-border-secondary text-text-primary hover:bg-background-secondary w-full sm:w-auto"
                href="/#services"
              >
                View Our Services
              </Link>
            </div>
          </div>
          <Image
            alt="HNV Technolabs mobile app development"
            width={587}
            height={720}
            className="h-auto w-[17.9375rem] animate-[fadeIn_1s_ease-out_0.5s_both] lg:w-[24.1875rem] xl:w-[36.6875rem]"
            src="/images/hero-img.png"
            priority
          />
        </div>
      </div>
    </section>
  );
}
