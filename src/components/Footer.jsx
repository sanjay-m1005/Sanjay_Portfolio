import { Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../data/portfolio";

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#F97316]/30 bg-[#240608]/92 py-8 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, "home")}
              className="font-display text-2xl font-bold text-gradient-red-orange"
            >
              {PROFILE.name}
            </a>
            <p className="mt-1 font-mono-code text-xs text-white/75">
              {PROFILE.role}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollTo(e, link.id)}
                className="text-xs font-medium text-white/75 transition hover:text-[#FDBA74] sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sanjay GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/45 bg-[#2A0709] text-white transition hover:border-[#FDBA74] hover:text-[#FDBA74]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sanjay LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/45 bg-[#2A0709] text-white transition hover:border-[#FDBA74] hover:text-[#FDBA74]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Sanjay"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/45 bg-[#2A0709] text-white transition hover:border-[#FDBA74] hover:text-[#FDBA74]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/70 sm:flex-row">
          <p className="font-mono-code text-[#FDBA74]">
            {PROFILE.name} • {PROFILE.shortLocation}
          </p>
          <p>Copyright © 2026 {PROFILE.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
