import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import ErrorBoundary from "./ErrorBoundary";

const ContactObject3D = lazy(() => import("./ContactObject3D"));

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

function WhatsAppIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.87 11.87 0 0 0 5.78 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function CubeFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-[#F97316]/35 bg-[#2A0709]/75 p-6 text-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#FB923C]/65 bg-gradient-to-br from-[#DC2626]/35 via-[#2A0709] to-[#F97316]/30 shadow-[0_0_28px_rgba(249,115,22,0.45)]">
        <span className="font-display text-4xl font-bold text-white">
          {PROFILE.initial}
        </span>
      </div>
      <div className="mt-3 font-mono-code text-xs text-[#FDBA74]">
        {PROFILE.name} • Monogram Cube
      </div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const { webgl, isMobile, reducedMotion, ready } = useCapabilities();

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please enter a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please write at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus({ state: "submitting", message: "" });
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `Portfolio Inquiry: ${form.subject.trim()}`,
          subject: form.subject.trim(),
          message: form.message.trim(),
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!(res.ok && (data.success === true || data.success === "true"))) {
        throw new Error(data.message || "Could not deliver via FormSubmit right now.");
      }
      setStatus({
        state: "success",
        message: "Message sent successfully! Thank you for reaching out.",
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        state: "error",
        message:
          err?.message || `Unable to deliver automatically. Email me directly at ${PROFILE.email}.`,
      });
    }
  };

  const show3D = ready && webgl && !reducedMotion;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#FDBA74]">
            GET IN TOUCH
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            Contact <span className="text-gradient-red-orange">Me</span>
          </h2>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-card relative h-64 w-full overflow-hidden rounded-3xl sm:h-72">
              {show3D ? (
                <ErrorBoundary fallback={<CubeFallback />}>
                  <Suspense fallback={<CubeFallback />}>
                    <ContactObject3D isMobile={isMobile} />
                  </Suspense>
                </ErrorBoundary>
              ) : (
                <CubeFallback />
              )}
            </div>

            <div className="glass-card space-y-3 rounded-3xl p-5 sm:p-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-sm text-white/90 transition hover:text-[#FDBA74]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F97316]" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 text-sm text-white/90 transition hover:text-[#FDBA74]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#F97316]" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-white/80">
                <MapPin className="h-4 w-4 shrink-0 text-[#EF4444]" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-orange inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-orange inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>

              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#FB923C]/65 bg-gradient-to-r from-[#DC2626]/40 via-[#2A0709]/80 to-[#F97316]/35 py-2.5 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#FDBA74] hover:shadow-[0_10px_24px_-8px_rgba(249,115,22,0.55)]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#FDBA74]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card flex h-full flex-col justify-between space-y-5 rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="mb-1.5 block font-mono-code text-xs text-white/85"
                    >
                      Name
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#F97316]/40 bg-[#2A0709]/80 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#FDBA74]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#FDBA74]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="c-email"
                      className="mb-1.5 block font-mono-code text-xs text-white/85"
                    >
                      Email
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#F97316]/40 bg-[#2A0709]/80 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#FDBA74]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#FDBA74]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-subject"
                    className="mb-1.5 block font-mono-code text-xs text-white/85"
                  >
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Opportunity or collaboration"
                    className="w-full rounded-xl border border-[#F97316]/40 bg-[#2A0709]/80 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#FDBA74]"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-[#FDBA74]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="c-message"
                    className="mb-1.5 block font-mono-code text-xs text-white/85"
                  >
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className="w-full resize-y rounded-xl border border-[#F97316]/40 bg-[#2A0709]/80 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#FDBA74]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#FDBA74]">{errors.message}</p>
                  )}
                </div>
              </div>

              {status.state === "success" && (
                <div className="flex items-center gap-2 rounded-xl border border-[#FDBA74]/55 bg-[#F97316]/20 p-3.5 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FDBA74]" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === "error" && (
                <div className="flex flex-col gap-2 rounded-xl border border-[#EF4444]/60 bg-[#DC2626]/20 p-3.5 text-xs text-white">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      form.subject || "Portfolio Contact"
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                    )}`}
                    className="w-fit font-semibold text-[#FDBA74] underline"
                  >
                    Send using Email App instead
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === "submitting"}
                className="btn-primary-flame inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm disabled:opacity-60 sm:w-auto"
              >
                {status.state === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
