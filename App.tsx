import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBand from "@/components/TrustBand";
import Pillars from "@/components/Pillars";
import Explorer from "@/components/Explorer";
import Benefits from "@/components/Benefits";
import Leadership from "@/components/Leadership";
import Testimonials from "@/components/Testimonials";
import Membership from "@/components/Membership";
import Faq from "@/components/Faq";
import Closing from "@/components/Closing";

export default function App() {
  return (
    <div className="min-h-screen bg-cream-100 font-body text-ink-900">
      <Navbar />
      <main>
        <Hero />
        <TrustBand />
        <Pillars />
        <Explorer />
        <Benefits />
        <Leadership />
        <Testimonials />
        <Membership />
        <Faq />
        <Closing />
      </main>
    </div>
  );
}
