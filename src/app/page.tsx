import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Faq from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Comparison from "@/components/Comparison";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Comparison />
        <Features />
        <Pricing />
        <Faq />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
