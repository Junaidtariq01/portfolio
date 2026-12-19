"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import {
  GlassCard,
  MagneticButton,
  Reveal,
} from "@/components/ui/MotionPrimitives";

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/JunaidTariq01",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.237 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/JunaidTariq01",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@theupcomingai",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 29 22">
        <path d="M27.9727 3.12324C27.6435 1.89323 26.6768 0.926623 25.4468 0.597366C23.2197 2.24288e-07 14.285 0 14.285 0C14.285 0 5.35042 2.24288e-07 3.12323 0.597366C1.89323 0.926623 0.926623 1.89323 0.597366 3.12324C2.24288e-07 5.35042 0 10 0 10C0 10 2.24288e-07 14.6496 0.597366 16.8768C0.926623 18.1068 1.89323 19.0734 3.12323 19.4026C5.35042 20 14.285 20 14.285 20C14.285 20 23.2197 20 25.4468 19.4026C26.6768 19.0734 27.6435 18.1068 27.9727 16.8768C28.5701 14.6496 28.5701 10 28.5701 10C28.5701 10 28.5677 5.35042 27.9727 3.12324Z" />
        <path
          d="M11.4253 14.2854L18.8477 10.0004L11.4253 5.71533V14.2854Z"
          style={{ fill: "var(--accent)" }}
        />
      </svg>
    ),
  },
];

type FieldErrors = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
};

type ContactContent = {
  email: string;
  phone: string;
  location: string;
  description: string;
  availability: string;
  socials: { name: string; url: string }[];
};

const Contact = ({ content }: { content: ContactContent }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2)
          return "Name must be at least 2 characters";
        return "";
      case "phone": {
        if (!value.trim()) return "Phone number is required";
        const pattern =
          /^\+?[0-9]{1,4}?[-.\s]?\(?\d{1,5}?\)?[-.\s]?\d{1,5}[-.\s]?\d{1,9}$/;
        if (!pattern.test(value.trim()))
          return "Please enter a valid phone number";
        const digitsOnly = value.replace(/\D/g, "");
        if (digitsOnly.length < 10)
          return "Phone number must contain at least 10 digits";
        return "";
      }
      case "email": {
        if (!value.trim()) return "Email is required";
        const emailRegex =
          /^(?!.*\.\.)(?!.*\.$)(?!^\.)[A-Za-z0-9]+([._%+-]?[A-Za-z0-9]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,12}$/;
        if (!emailRegex.test(value.trim()))
          return "Please enter a valid email address";
        return "";
      }
      case "message":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 10)
          return "Message must be at least 10 characters";
        return "";
      default:
        return "";
    }
  };

  useEffect(() => {
    if (status !== "success" && status !== "error") return;
    const timer = window.setTimeout(() => setStatus("idle"), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: FieldErrors = {
      name: validateField("name", formData.name),
      phone: validateField("phone", formData.phone),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };

    setFieldErrors(errors);

    if (errors.name || errors.phone || errors.email || errors.message) {
      setStatus("error");
      setErrorMessage("Please fix the highlighted fields before submitting.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.error || "Failed to send message.");
      }

      setStatus("success");
      setFormData({ name: "", phone: "", email: "", message: "" });
      setFieldErrors({});
    } catch (error) {
      setStatus("error");
      setErrorMessage((error as Error).message || "Something went wrong.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "email") {
      setFieldErrors((prev) => ({
        ...prev,
        email: validateField("email", value),
      }));
      return;
    }

    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.currentTarget;
    setFieldErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const inputClass = (error?: string) =>
    `glass-input w-full px-4 py-3 rounded-xl text-sm ${
      error
        ? "!border-red-500/80 focus:!shadow-[0_0_0_3px_rgba(239,68,68,0.2)]"
        : ""
    }`;

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 flex justify-center items-center w-full"
      aria-labelledby="contact-heading"
    >
      <div className="px-4 sm:px-6 lg:px-0 w-full lg:w-[85%] max-w-7xl mx-auto">
        <Reveal
          variant="blur-in"
          className="flex flex-col gap-4 max-w-xl mb-12"
        >
          <span className="glass-pill w-fit px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Get In Touch
          </span>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-heading)] leading-tight tracking-tight"
          >
            Let&apos;s Work <span className="text-gradient">Together</span>
          </h2>
          <p className="text-sm sm:text-base leading-7 text-[var(--text-body)] max-w-md">
            Have a project in mind or want to discuss potential opportunities?
            Reach out via the form or connect with me on social platforms.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form Glass Card */}
          <Reveal variant="fade-up" className="lg:col-span-7">
            <GlassCard spotlight={false} className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-body)] mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!fieldErrors.name}
                      className={inputClass(fieldErrors.name)}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-body)] mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+91 555 123 4567"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!fieldErrors.phone}
                      className={inputClass(fieldErrors.phone)}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-body)] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!fieldErrors.email}
                    className={inputClass(fieldErrors.email)}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-body)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your idea, timeline, or question..."
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={5}
                    aria-invalid={!!fieldErrors.message}
                    className={inputClass(fieldErrors.message)}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-sm text-emerald-400 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Message sent successfully! I&apos;ll get back to you soon.
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/15 border border-red-500/35 text-sm text-red-400 font-medium"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {errorMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                <MagneticButton
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-gradient h-12 px-8 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </MagneticButton>
              </form>
            </GlassCard>
          </Reveal>

          {/* Contact Information Glass Card */}
          <Reveal variant="fade-up" delay={0.12} className="lg:col-span-5">
            <GlassCard className="p-6 sm:p-8 space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-heading)] mb-2">
                  Contact Information
                </h3>
                <p className="text-sm text-[var(--text-muted)] mb-4">
                  {content.description}
                </p>
              </div>

              <a
                href={`mailto:${content.email}`}
                className="group flex items-center gap-4 p-4 rounded-2xl border border-[var(--border-glass)] bg-white/[0.03] hover:border-[var(--border-glass-hover)] transition-all mb-5"
              >
                <span
                  className="p-3.5 rounded-xl text-white shrink-0 shadow-md transition-transform group-hover:scale-110"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent), var(--accent-2))",
                  }}
                >
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[var(--text-heading)] break-all">
                    {content.email}
                  </p>
                </div>
              </a>

              {content.phone && (
                <a
                  href={`tel:${content.phone}`}
                  className="group flex items-center gap-4 p-4 rounded-2xl border border-[var(--border-glass)] bg-white/[0.03] hover:border-[var(--border-glass-hover)] transition-all"
                >
                  <span
                    className="p-3.5 rounded-xl text-white shrink-0 shadow-md"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent), var(--accent-2))",
                    }}
                  >
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Phone
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[var(--text-heading)]">
                      {content.phone}
                    </p>
                  </div>
                </a>
              )}

              {content.location && (
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-[var(--border-glass)] bg-white/[0.03]">
                  <span
                    className="p-3.5 rounded-xl text-white shrink-0 shadow-md"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent), var(--accent-2))",
                    }}
                  >
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[var(--text-heading)]">
                      {content.location}
                    </p>
                  </div>
                </div>
              )}

              <div className="glass-pill rounded-2xl p-4 flex items-center gap-4 mb-5">
                <Sparkles className="w-5 h-5 text-[var(--accent-2)] shrink-0" />
                <p className="text-xs sm:text-sm text-[var(--text-body)]">
                  {content.availability}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
                  Connect With Me
                </h4>
                <div className="flex flex-wrap gap-3">
                  {content.socials.map((link) => (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -4, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-glass p-3.5 rounded-2xl inline-flex items-center gap-2 text-sm font-medium"
                      aria-label={`Visit my ${link.name} profile`}
                    >
                      {
                        socialLinks.find((social) => social.name === link.name)
                          ?.icon
                      }
                      <span className="hidden sm:inline text-xs">
                        {link.name}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
