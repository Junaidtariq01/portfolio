import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Terms of Service — Junaid Tariq",
  description: "Terms of service for Junaid Tariq's portfolio.",
};

export default async function TermsOfServicePage() {
  const content = (await getSiteContent()).terms as unknown as {
    title: string; updated: string; contactEmail: string;
    sections: { title: string; paragraphs: string[] }[];
  };

  return (
    <main className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-0">
      <div className="w-full lg:w-[75%] max-w-4xl mx-auto">
        <Link href="/" className="btn-glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8"><ArrowLeft className="w-4 h-4" />Back to Portfolio</Link>
        <article className="glass-panel rounded-[2rem] p-8 sm:p-12 space-y-8">
          <header className="space-y-4 border-b border-[var(--border-glass)] pb-8">
            <span className="glass-pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]"><FileText className="w-3.5 h-3.5" />Legal</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">{content.title}</h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">Last updated: {content.updated}</p>
          </header>
          <div className="space-y-7">
            {content.sections.map((section) => <section key={section.title} className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-[var(--text-heading)]">{section.title}</h2>
              {section.paragraphs.map((paragraph, i) => <p key={i} className="text-sm sm:text-base leading-7 text-[var(--text-body)]">{paragraph}</p>)}
            </section>)}
          </div>
          <footer className="pt-8 border-t border-[var(--border-glass)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <p>Questions? Email <a href={`mailto:${content.contactEmail}`} className="text-[var(--accent)] hover:underline font-medium">{content.contactEmail}</a></p>
            <Link href="/privacy" className="text-[var(--text-body)] hover:text-[var(--accent)] font-medium transition-colors">View Privacy Policy →</Link>
          </footer>
        </article>
      </div>
    </main>
  );
}
