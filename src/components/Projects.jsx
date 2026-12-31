import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ExternalLink, Github, Layers } from "lucide-react";
import { PROJECT_FILTERS, PROJECTS } from "../data/portfolio";
import TiltCard from "./TiltCard";

function ProjectSvg({ id }) {
  switch (id) {
    case "muthu-medical":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          <rect
            x="10"
            y="14"
            width="44"
            height="38"
            rx="8"
            fill="#EF4444"
            fillOpacity="0.24"
            stroke="#FB923C"
            strokeWidth="2.3"
          />
          <path
            d="M32 23 V43 M22 33 H42"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx="48" cy="18" r="5" fill="#2A0709" stroke="#F97316" strokeWidth="2.2" />
          <circle cx="48" cy="18" r="1.8" fill="#FDBA74" />
        </svg>
      );
    case "live-token":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M10 22 C10 18.7 12.7 16 16 16 H48 C51.3 16 54 18.7 54 22 V27 A5 5 0 0 0 54 37 V42 C54 45.3 51.3 48 48 48 H16 C12.7 48 10 45.3 10 42 V37 A5 5 0 0 0 10 27 V22 Z"
            fill="#F97316"
            fillOpacity="0.22"
            stroke="#EF4444"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M25 22 V42"
            stroke="#FDBA74"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          <path
            d="M33 27 H45 M33 34 H41"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "student-ms":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          <rect
            x="10"
            y="22"
            width="44"
            height="26"
            rx="4"
            fill="#EF4444"
            fillOpacity="0.22"
            stroke="#F97316"
            strokeWidth="2.3"
          />
          <path
            d="M27 48 V54 M37 48 V54 M21 54 H43"
            stroke="#FDBA74"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M32 10 L48 17 L32 24 L16 17 L32 10 Z"
            fill="#2A0709"
            stroke="#FDBA74"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M19 38 H33 M19 42 H27"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tech-path":
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="21"
            fill="#F97316"
            fillOpacity="0.2"
            stroke="#F97316"
            strokeWidth="2.3"
          />
          <path
            d="M39 21 L29 29 L21 41 L35 35 L39 21 Z"
            fill="#EF4444"
            fillOpacity="0.6"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="2.6" fill="#FDBA74" />
        </svg>
      );
  }
}

function ProjectIcon({ id }) {
  return (
    <motion.div
      whileHover={{ rotateY: 18, rotateX: -12, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      style={{ transformStyle: "preserve-3d", perspective: 600 }}
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FB923C]/45 bg-gradient-to-br from-[#EF4444]/30 via-[#2A0709] to-[#F97316]/25 shadow-[0_0_24px_rgba(239,68,68,0.45)]"
    >
      <ProjectSvg id={id} />
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#FDBA74]">
            SELECTED WORK
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            Featured <span className="text-gradient-red-orange">Projects</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/75">
            Explore what each project solves, the tech stack used, and jump straight to live demos or source code.
          </p>

          <div className="mt-7 inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#F97316]/40 bg-[#2A0709]/80 p-1.5 backdrop-blur-md">
            {PROJECT_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  filter === tab.id
                    ? "bg-gradient-to-r from-[#DC2626] via-[#EA580C] to-[#F97316] text-white shadow-[0_0_18px_rgba(249,115,22,0.5)]"
                    : "text-white/75 hover:text-[#FDBA74]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => {
            const primaryUrl = project.liveUrl || project.githubUrl;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex"
              >
                <TiltCard
                  className="w-full"
                  innerClassName="p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <ProjectIcon id={project.id} />
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="font-mono-code text-xs font-semibold text-[#FDBA74]">
                          0{index + 1}
                        </span>
                        <span className="rounded-full border border-[#EF4444]/45 bg-[#DC2626]/20 px-2.5 py-0.5 font-mono-code text-[10px] text-[#FDBA74]">
                          {project.categoryLabel}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5">
                      {primaryUrl ? (
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 font-display text-xl font-bold text-white transition hover:text-[#FDBA74] sm:text-2xl"
                        >
                          <span>{project.title}</span>
                          <ExternalLink className="h-4 w-4 shrink-0 text-[#F97316] opacity-75 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </a>
                      ) : (
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {project.title}
                        </h3>
                      )}
                      <p className="mt-1 font-mono-code text-xs text-[#FDBA74]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-white/85">
                      {project.description}
                    </p>

                    {project.highlights?.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 text-xs text-white/80 sm:text-sm">
                        {project.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#EF4444] to-[#F97316]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5">
                      <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-white/65">
                        <Layers className="h-3 w-3 text-[#F97316]" />
                        <span>Technologies Used</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[#FB923C]/35 bg-[#2A0709]/85 px-2.5 py-1 font-mono-code text-[11px] font-medium text-white/90"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-flame inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${
                          project.liveUrl ? "btn-outline-orange" : "btn-primary-flame"
                        } inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}

                    {!project.liveUrl && !project.githubUrl && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FB923C]/40 bg-[#2A0709]/80 px-3.5 py-1.5 font-mono-code text-[11px] text-[#FDBA74]">
                        <Clock className="h-3 w-3 text-[#F97316]" />
                        GitHub Link — Coming Soon
                      </span>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
