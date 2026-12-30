import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Award, Download, Github, Linkedin, MapPin, User } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import ErrorBoundary from "./ErrorBoundary";

const HeroParticlesCanvas = lazy(() =>
  import("./HeroScene3D").then((m) => ({ default: m.HeroParticlesCanvas }))
);
const HeroRingCanvas = lazy(() =>
  import("./HeroScene3D").then((m) => ({ default: m.HeroRingCanvas }))
);

function useTypingEffect(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;
    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 55);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 32);
    } else {
      setDeleting(false);
      setWordIndex((w) => (w + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words]);

  return words[wordIndex].slice(0, charIndex);
}

export default function Hero({ onOpenCertificates }) {
  const typedRole = useTypingEffect(PROFILE.typingRoles);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { webgl, isMobile, reducedMotion, ready } = useCapabilities();
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  };

  const show3D = ready && webgl && !reducedMotion;

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {show3D && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-90"
          aria-hidden="true"
        >
          <ErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <HeroParticlesCanvas pointerRef={pointerRef} isMobile={isMobile} />
            </Suspense>
          </ErrorBoundary>
        </div>
      )}

      <div
        aria-hidden="true"
        className="animate-ember-float pointer-events-none absolute -top-20 -left-20 h-96 w-96 rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, #EF4444, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="animate-ember-float pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full opacity-35 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #F97316, transparent 70%)",
          animationDelay: "-6s",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FB923C]/45 bg-[#DC2626]/20 px-4 py-1.5 font-mono-code text-xs font-semibold text-[#FDBA74] backdrop-blur-md"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F97316]" />
              <span>{PROFILE.shortLocation} • Open to Work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
            >
              <span className="text-gradient-red-orange">{PROFILE.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 flex min-h-[2.2rem] items-center justify-center font-mono-code text-base font-semibold text-[#FDBA74] sm:text-xl lg:justify-start"
            >
              <span>{typedRole}</span>
              <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-[#EF4444]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:mx-0"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary-flame inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumeFile}
                download={PROFILE.resumeDownloadName}
                className="btn-outline-orange inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm"
              >
                <Download className="h-4 w-4 text-[#FDBA74]" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenCertificates}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EF4444]/70 bg-[#DC2626]/25 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#FDBA74] hover:bg-[#DC2626]/40 hover:shadow-[0_10px_26px_-8px_rgba(239,68,68,0.7)]"
              >
                <Award className="h-4 w-4 text-[#FDBA74]" />
                <span>Certificates</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-7 flex items-center justify-center gap-3 lg:justify-start"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/45 bg-[#2A0709]/75 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition hover:border-[#FDBA74] hover:text-[#FDBA74]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/45 bg-[#2A0709]/75 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition hover:border-[#FDBA74] hover:text-[#FDBA74]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
            >
              {show3D ? (
                <div className="pointer-events-none absolute inset-0 z-0">
                  <ErrorBoundary fallback={null}>
                    <Suspense fallback={null}>
                      <HeroRingCanvas pointerRef={pointerRef} isMobile={isMobile} />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 z-0 rounded-full border-2 border-[#FB923C]/70 shadow-[0_0_36px_rgba(239,68,68,0.65)]"
                />
              )}

              <div className="relative z-10 h-52 w-52 overflow-hidden rounded-full border-2 border-[#F97316]/75 bg-[#2A0709] shadow-[0_0_50px_rgba(239,68,68,0.55),0_0_24px_rgba(249,115,22,0.45)] sm:h-64 sm:w-64">
                {imgError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center text-white/75">
                    <User className="h-14 w-14 text-[#FDBA74]" />
                    <span className="mt-2 font-mono-code text-xs">{PROFILE.name}</span>
                  </div>
                ) : (
                  <img
                    src={PROFILE.profileImage}
                    onError={() => setImgError(true)}
                    alt={`${PROFILE.name} - ${PROFILE.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
