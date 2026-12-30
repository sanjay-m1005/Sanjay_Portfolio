import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../data/portfolio";

export default function Navbar({ onOpenCertificates }) {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const pos = window.scrollY + 160;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= pos) {
          setActive(NAV_LINKS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav py-3 shadow-2xl shadow-black/40" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EF4444]/70 bg-gradient-to-br from-[#DC2626]/45 to-[#F97316]/30 font-display text-lg font-bold text-white shadow-[0_0_20px_rgba(239,68,68,0.5)]">
            {PROFILE.initial}
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-gradient-red-orange sm:text-2xl">
            {PROFILE.brand}
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#F97316]/35 bg-[#2A0709]/70 px-2 py-1.5 backdrop-blur-xl md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? "font-semibold text-white" : "text-white/75 hover:text-[#FDBA74]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="glass-nav-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#DC2626] via-[#EA580C] to-[#F97316] shadow-[0_0_20px_rgba(249,115,22,0.5)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCertificates}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EF4444]/65 bg-[#DC2626]/25 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#FDBA74] hover:text-[#FDBA74]"
          >
            <Award className="h-3.5 w-3.5 text-[#FDBA74]" />
            <span>Certificates</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="btn-outline-orange hidden rounded-full px-4 py-2 text-xs md:inline-flex"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/45 bg-[#2A0709]/85 text-white transition hover:border-[#FDBA74] hover:text-[#FDBA74] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#FB923C]/25 bg-[#2A0709]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "border border-[#FDBA74]/60 bg-gradient-to-r from-[#DC2626]/45 to-[#F97316]/30 text-white"
                        : "border border-white/10 text-white/80 hover:text-[#FDBA74]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
