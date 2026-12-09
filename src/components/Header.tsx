"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="font-[family-name:var(--font-stack-sans-text)] fixed top-4 left-1/2 z-50 mx-auto flex w-[calc(100%-32px)] max-w-[76rem] -translate-x-1/2 items-center justify-between rounded-xl bg-white px-6 py-4 md:top-6 md:rounded-2xl lg:top-7 xl:w-full">
      <Link href="/" className="w-[9.0625rem] focus-visible:outline-primary-base">
        <Logo />
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden p-1 lg:block">
        <ul className="flex items-center">
          {navLinks.map((link) => (
            <li key={link.href} className="px-4 py-2">
              <Link
                className="text-md font-light duration-100 focus-visible:outline-primary-dark text-text-secondary hover:text-primary-dark"
                href={link.href}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop CTA */}
      <div className="hidden items-center gap-3 lg:inline-flex">
        <Link
          className="inline-flex items-center justify-center gap-1 rounded-[10px] px-4 py-2.5 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 bg-background-primary border border-border-secondary text-text-primary hover:bg-background-secondary focus-visible:ring-4 focus-visible:ring-[rgba(16,_24,_40,_0.05)]"
          href="/#contact"
        >
          Get in Touch
        </Link>
        <Link
          className="inline-flex items-center justify-center gap-1 rounded-[10px] border px-4 py-2.5 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 border-white/10 text-white [background:linear-gradient(180deg,rgba(255,255,255,0.16)0%,rgba(255,255,255,0)100%),#181B25] [box-shadow:0_1px_2px_0_rgba(21,14,27,0.24),_0_0_0_1px_#000] hover:bg-gray-700 focus-visible:[box-shadow:_0_1px_2px_0_rgba(16,_24,_40,_0.05),_0_0_0_4px_#F2F4F7]"
          href="/#services"
        >
          Start a Project
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="relative flex items-center justify-center lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex gap-1 font-[family-name:var(--font-inter)] text-sm font-medium -tracking-[0.084px] transition-colors duration-300 focus-visible:outline-0 border border-border-secondary hover:bg-background-secondary focus-visible:ring-4 focus-visible:ring-[rgba(16,_24,_40,_0.05)] size-10 cursor-pointer items-center justify-center rounded-lg bg-white px-0 py-0 text-text-primary"
        >
          {mobileMenuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl bg-white p-4 shadow-lg lg:hidden">
          <nav>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    className="block rounded-lg px-4 py-2 text-md font-light text-text-secondary hover:bg-background-secondary hover:text-primary-dark"
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-2">
                <Link
                  className="inline-flex items-center justify-center rounded-[10px] px-4 py-2.5 text-sm font-medium border border-border-secondary text-text-primary hover:bg-background-secondary"
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get in Touch
                </Link>
                <Link
                  className="inline-flex items-center justify-center rounded-[10px] border px-4 py-2.5 text-sm font-medium border-white/10 text-white [background:linear-gradient(180deg,rgba(255,255,255,0.16)0%,rgba(255,255,255,0)100%),#181B25]"
                  href="/#services"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Start a Project
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
