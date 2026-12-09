import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HeroStats from "@/components/HeroStats";
import Features from "@/components/Features";
import AppShowcase from "@/components/AppShowcase";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="animate-[fadeIn_0.7s_ease-out] min-h-screen">
        <div className="min-h-screen">
          <Hero />
          <HeroStats />
          <Features />
          <AppShowcase />
          <Testimonials />
          <FAQ />
          <CTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
