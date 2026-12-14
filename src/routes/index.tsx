import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/essl/Hero";
import { Navbar } from "@/components/essl/Navbar";
import { Trust } from "@/components/essl/Trust";
import { About } from "@/components/essl/About";
import { Services } from "@/components/essl/Services";
import { WhyUs } from "@/components/essl/WhyUs";
import { ClientApp } from "@/components/essl/ClientApp";
import { News, Industries } from "@/components/essl/NewsIndustries";
import { Coverage, Dependable } from "@/components/essl/Coverage";
import { ClientConfidence, FinalCTA, FAQ } from "@/components/essl/Closing";
import { Footer } from "@/components/essl/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ESSL | European Security Services London – Security Evolved" },
      {
        name: "description",
        content:
          "Professional UK security services from London to Leeds: manned guarding, mobile patrols, event, retail and construction security.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-[#050810] text-ice">
      <Navbar />
      <Hero />
      <Trust />
      <About />
      <Services />
      <WhyUs />
      <ClientApp />
      <News />
      <Industries />
      <Coverage />
      <Dependable />
      <ClientConfidence />
      <FinalCTA />
      <FAQ />
      <Footer />
    </main>
  );
}
