import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col items-center justify-center bg-[linear-gradient(180deg,#DDD7FE_0%,#FFF_100%)] px-6 py-24 text-center">
        <div className="relative isolate">
          {/* Decorative background element */}
          <div className="absolute -top-24 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-base/20 blur-3xl" />
          
          <h1 className="text-[120px] font-light leading-none -tracking-[4px] text-text-primary md:text-[180px]">
            404
          </h1>
          
          <div className="mt-4 space-y-4">
            <h2 className="text-display-sm -tracking-[0.96px] text-text-primary lg:text-display-md">
              Lost in space?
            </h2>
            <p className="mx-auto max-w-[30rem] text-md font-light text-text-secondary md:text-xl">
              The page you're looking for doesn't exist or has been moved. 
              Let's get you back on track.
            </p>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 border-white/10 text-white [background:linear-gradient(180deg,rgba(255,255,255,0.16)0%,rgba(255,255,255,0)100%),#181B25] [box-shadow:0_1px_2px_0_rgba(21,14,27,0.24),_0_0_0_1px_#000] hover:bg-gray-700 w-full sm:w-auto"
            >
              <Home className="size-4" />
              Back to Home
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 bg-white border border-border-secondary text-text-primary hover:bg-background-secondary w-full sm:w-auto shadow-sm"
            >
              <ArrowLeft className="size-4" />
              View Services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
