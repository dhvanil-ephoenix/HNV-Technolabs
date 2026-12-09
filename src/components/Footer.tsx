import Link from "next/link";
import Logo from "./Logo";

const footerLinks = {
  Services: [
    { label: "Android Development", href: "/#services" },
    { label: "iOS Development", href: "/#services" },
    { label: "Cross-Platform Apps", href: "/#services" },
    { label: "UI/UX Design", href: "/#services" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Our Work", href: "/#portfolio" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Support: [
    { label: "Contact Us", href: "/#contact" },
    { label: "Get a Quote", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  Legal: [
    { label: "Terms of Use", href: "/fotoyan/terms" },
    { label: "Privacy Policy", href: "/fotoyan/privacy" },
    { label: "Premium Terms", href: "/fotoyan/premium-terms" },
    { label: "Delete Account", href: "/fotoyan/delete-account" },
  ],
  // Connect: [
  //   { label: "LinkedIn", href: "#" },
  //   { label: "Twitter", href: "#" },
  //   { label: "Instagram", href: "#" },
  //   { label: "GitHub", href: "#" },
  // ],
};

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-[76rem] px-4 py-14 md:py-14 lg:py-20 xl:px-0">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-[18.75rem]">
            <Logo />
            <p className="mt-4 text-md font-light text-text-secondary">
              HNV Technolabs builds high-quality Android and iOS mobile
              applications for startups and enterprises worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-medium text-text-primary">
                  {category}
                </h4>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-light text-text-secondary transition-colors duration-300 hover:text-primary-base"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col-reverse items-center justify-center md:mt-16 md:flex-row">
          <p className="mt-5 text-center text-sm font-medium tracking-[0.28px] text-text-tertiary sm:text-left md:mt-0">
            &copy; {new Date().getFullYear()} HNV Technolabs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
