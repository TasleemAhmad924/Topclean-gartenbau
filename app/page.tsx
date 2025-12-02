import Hero from "@/components/Hero";
import Services from "@/components/Services";
import References from "@/components/References";
import AboSection from "@/components/AboSection";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  description: "Topclean Garten- & Landschaftsbau in Lübeck: Wir übernehmen Neubau, Gartenpflege, Bepflanzung, Rollrasen und Winterdienst – regional, zuverlässig und transparent.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Hero />
      <Services />
      <References />
      <AboSection />
      <FAQ />
      <Contact />
    </main>
  );
}
