import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/hero/Hero";
import Rules from "@/components/sections/Rules";
import Philosophy from "@/components/sections/Philosophy";
import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import Interface from "@/components/sections/Interface";
import People from "@/components/sections/People";
import Safety from "@/components/sections/Safety";
import Roadmap from "@/components/sections/Roadmap";
import Faq from "@/components/sections/Faq";
import Launch from "@/components/sections/Launch";
import Footer from "@/components/Footer";
import LaunchModal from "@/components/LaunchModal";
import MobileCta from "@/components/MobileCta";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const openLaunch = () => setModalOpen(true);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="page-bg" />
      <div className="page-grain" />

      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        Перейти к содержанию
      </a>

      <Header onLaunch={openLaunch} />

      <main>
        <Hero />
        <Rules />
        <Philosophy />
        <About />
        <Capabilities />
        <Interface />
        <People />
        <Safety />
        <Roadmap />
        <Faq />
        <Launch onLaunch={openLaunch} />
      </main>

      <Footer onLaunch={openLaunch} />

      <MobileCta onLaunch={openLaunch} />
      <LaunchModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
