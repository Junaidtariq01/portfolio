"use client";

import React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/MotionPrimitives";

const currentYear = new Date().getFullYear();

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { name: "Home", href: "/#hero" },
      { name: "About", href: "/#about" },
      { name: "Services", href: "/#services" },
      { name: "Portfolio", href: "/#portfolio" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Web Development", href: "/#services" },
      { name: "IoT & AI Integration", href: "/#services" },
      { name: "UI/UX Design", href: "/#services" },
      { name: "Consulting", href: "/#services" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Contact", href: "/#contact" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative pt-16 pb-10 px-4 sm:px-6 lg:px-0">
      <div className="w-full lg:w-[85%] max-w-7xl mx-auto">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <Reveal variant="fade-up" className="space-y-4">
              <Link
                href="/#hero"
                className="text-2xl font-extrabold tracking-tight text-[var(--text-heading)] inline-block"
              >
                Junaid <span className="text-gradient">Tariq</span>
              </Link>
              <p className="text-sm leading-6 text-[var(--text-muted)] max-w-xs">
                Creating seamless, scalable, and user-centric digital
                experiences, from interactive frontends to intelligent backend
                architectures.
              </p>
            </Reveal>

            {/* Navigation Groups */}
            {footerLinks.map((section, index) => (
              <Reveal
                key={section.title}
                variant="fade-up"
                delay={(index + 1) * 0.08}
                className="space-y-4"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--accent)]">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--text-body)] hover:text-[var(--accent)] transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-6 border-t border-[var(--border-glass)] flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              © {currentYear} Junaid Tariq. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs">
              <Link
                href="/privacy"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/#hero"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
              >
                Back to top ↑
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
