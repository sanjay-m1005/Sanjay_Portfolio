import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Loader from "./components/Loader";
import CursorSpotlight from "./components/CursorSpotlight";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Training from "./components/Training";
import Education from "./components/Education";
import CertificatesModal, { CertificatesSection } from "./components/CertificatesModal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [certsOpen, setCertsOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ember-grid text-white selection:bg-[#EF4444]/50 selection:text-[#FDBA74]">
        <AnimatePresence>
          {loading && <Loader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        <CursorSpotlight />

        <CertificatesModal
          isOpen={certsOpen}
          onClose={() => setCertsOpen(false)}
        />

        <div className="relative z-10">
          <Navbar onOpenCertificates={() => setCertsOpen(true)} />
          <main>
            <Hero onOpenCertificates={() => setCertsOpen(true)} />
            <About />
            <Skills />
            <Projects />
            <Training onOpenCertificates={() => setCertsOpen(true)} />
            <Education />
            <CertificatesSection onOpenModal={() => setCertsOpen(true)} />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
