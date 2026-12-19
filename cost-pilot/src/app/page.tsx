import { CTASection } from "@/components/home/cta-section";
import { FAQ } from "@/components/home/faq";
import { Features } from "@/components/home/features";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#1b2920]">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <Features />
      <CTASection />
      <FAQ />
      <Footer />
    </main>
  );
}
