"use client";

import React, { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ThemeCustomizer from "./ThemeCustomizer";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "About", href: "/#about", id: "#about" },
  { name: "Services", href: "/#services", id: "#services" },
  { name: "Skills", href: "/#skills", id: "#skills" },
  { name: "Portfolio", href: "/#portfolio", id: "#portfolio" },
  { name: "Tools", href: "/tools", id: "/tools" },
  { name: "Education", href: "/#education", id: "#education" },
  { name: "Contact", href: "/#contact", id: "#contact" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isOpenNav, setIsOpenNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#hero");
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section spy for sliding glass nav indicator
  useEffect(() => {
    const sectionIds = ["hero", "about", "services", "skills", "portfolio", "education", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape or outside click
  useEffect(() => {
    if (!isOpenNav) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpenNav(false);
    };
    const handleOutside = (e: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setIsOpenNav(false);
      }
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [isOpenNav]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2.5 px-3 sm:px-6" : "py-4 px-4 sm:px-6"
      }`}
    >
      <div
        ref={mobileMenuRef}
        className={`relative mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "glass-panel-strong rounded-full px-4 sm:px-5 py-2 max-w-6xl"
            : "w-full lg:w-[85%] max-w-7xl px-1"
        }`}
      >
        {/* Logo + Name */}
        <Link href="/#hero" className="flex items-center gap-2.5 shrink-0 group">
          <Logo />
          <span className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
            Junaid <span className="text-gradient">Tariq</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center"
        >
          <ul className="flex items-center gap-1 glass-pill rounded-full p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id || (link.id === "/tools" && pathname === "/tools");
              return (
                <li key={link.name} className="relative">
                  <Link
                    href={link.href}
                    className={`relative z-10 block px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                    }`}
                  >
                    {link.name}
                  </Link>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      style={{
                        background:
                          "linear-gradient(135deg, var(--accent), var(--accent-2))",
                      }}
                      className="absolute inset-0 rounded-full shadow-md"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeCustomizer />

          <Link href="/#contact" className="hidden md:block">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-gradient h-10 px-5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Contact
            </motion.button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpenNav((prev) => !prev)}
            aria-label={isOpenNav ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpenNav}
            className="lg:hidden glass-pill h-10 w-10 rounded-full flex items-center justify-center text-[var(--text-heading)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpenNav ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpenNav && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel-strong absolute top-full right-0 mt-3 w-64 rounded-2xl overflow-hidden z-50 lg:hidden"
            >
              <div className="p-3">
                <nav aria-label="Mobile navigation">
                  <ul className="flex flex-col gap-1">
                    {navLinks.map((link) => {
                      const isActive = activeSection === link.id || (link.id === "/tools" && pathname === "/tools");
                      return (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            onClick={() => setIsOpenNav(false)}
                            className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                              isActive
                                ? "text-white bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] shadow-md"
                                : "text-[var(--text-body)] hover:bg-white/10 hover:text-[var(--text-heading)]"
                            }`}
                          >
                            {link.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mt-3 pt-3 border-t border-[var(--border-glass)]">
                  <Link href="/#contact" onClick={() => setIsOpenNav(false)}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      className="btn-gradient w-full h-10 rounded-xl text-xs font-bold uppercase tracking-wider"
                    >
                      Let&apos;s Talk
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
