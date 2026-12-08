import Hero3D from "@/components/Hero3D";
import HeroOverlay from "@/components/HeroOverlay";
import AboutSection from "@/components/AboutSection";
import FeatureCard from "@/components/FeatureCard";
import PortfolioGallery from "@/components/PortfolioGallery";
import ContactSection from "@/components/ContactSection";
import { Box, Sparkles, Gauge } from "lucide-react";

const features = [
  {
    title: "Immersive 3D",
    description: "Interactive WebGL scenes that add depth without getting in the way of your content.",
    icon: Box,
  },
  {
    title: "Motion with purpose",
    description: "Thoughtful transitions and micro-interactions that make the experience feel responsive.",
    icon: Sparkles,
  },
  {
    title: "Performance minded",
    description: "A responsive foundation designed to keep the experience usable across devices.",
    icon: Gauge,
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background">
      <section id="home" className="relative isolate min-h-screen overflow-hidden">
        <Hero3D />
        <HeroOverlay />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section id="features" className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 pb-24 pt-12 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </section>

      <AboutSection />
      <div className="mx-auto my-8 h-px w-[min(90%,80rem)] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <PortfolioGallery />
      <ContactSection />
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Premium 3D Experience. Built for the web.
      </footer>
    </main>
  );
}
