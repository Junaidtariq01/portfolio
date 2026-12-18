import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — Junaid Tariq",
  description:
    "Privacy Policy describing how Junaid Tariq's portfolio handles contact form submissions, analytics, and local preferences.",
};

const sections = [
  {
    title: "1. Information You Provide",
    body: [
      "When you submit a message through the Contact form, you voluntarily share your name, email address, phone number, and message content. This information is used solely to respond to your inquiry or discuss potential project collaborations.",
      "Messages sent through the floating Gemini Assistant are processed solely to generate a reply during your browsing session and are not stored permanently by this website.",
    ],
  },
  {
    title: "2. Email Delivery & Third-Party Services",
    body: [
      "Contact form submissions are delivered using Brevo transactional email services. When live AI mode is enabled for the Gemini Assistant, your chat prompt is sent to Google's Gemini API strictly to generate a response.",
      "Anonymous, privacy-friendly traffic metrics may be collected using Vercel Analytics to understand general site performance and page visits.",
    ],
  },
  {
    title: "3. Local Storage & Theme Preferences",
    body: [
      "This portfolio stores your selected color palette, dark/light mode, and glass blur intensity in your browser's localStorage so your visual preferences persist across visits. No advertising or cross-site tracking cookies are used.",
    ],
  },
  {
    title: "4. Data Retention & Your Rights",
    body: [
      "Your contact information is never sold, rented, or shared with third-party marketers. If you would like any email correspondence or contact details removed, simply email thejunaidtariq@gmail.com and your request will be honored promptly.",
    ],
  },
  {
    title: "5. External Links",
    body: [
      "This portfolio includes links to external websites such as GitHub, LinkedIn, YouTube, and live project demos. Those sites operate under their own privacy policies, and you are encouraged to review them when visiting.",
    ],
  },
  {
    title: "6. Updates to This Policy",
    body: [
      "This Privacy Policy may be updated occasionally as new features are added to the portfolio. Changes take effect immediately upon being posted on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-0">
      <div className="w-full lg:w-[75%] max-w-4xl mx-auto">
        <Link
          href="/"
          className="btn-glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <article className="glass-panel rounded-[2rem] p-8 sm:p-12 space-y-8">
          <header className="space-y-4 border-b border-[var(--border-glass)] pb-8">
            <span className="glass-pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              <Shield className="w-3.5 h-3.5" />
              Legal
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
              Privacy <span className="text-gradient">Policy</span>
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Last updated: December 2026
            </p>
          </header>

          <div className="space-y-7">
            {sections.map((section) => (
              <section key={section.title} className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-[var(--text-heading)]">
                  {section.title}
                </h2>
                {section.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base leading-7 text-[var(--text-body)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <footer className="pt-8 border-t border-[var(--border-glass)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <p>
              Questions? Email{" "}
              <a
                href="mailto:thejunaidtariq@gmail.com"
                className="text-[var(--accent)] hover:underline font-medium"
              >
                thejunaidtariq@gmail.com
              </a>
            </p>
            <Link
              href="/terms"
              className="text-[var(--text-body)] hover:text-[var(--accent)] font-medium transition-colors"
            >
              View Terms of Service →
            </Link>
          </footer>
        </article>
      </div>
    </main>
  );
}
