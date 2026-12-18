"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<"default" | "pointer" | "view" | "text">("default");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Inner dot follows tightly; outer glass ring glides smoothly behind
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reduced.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant("default");
        return;
      }

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setVariant("text");
      } else if (target.closest("[data-cursor='view']")) {
        setVariant("view");
      } else if (target.closest("a, button, [role='button'], summary, label")) {
        setVariant("pointer");
      } else {
        setVariant("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isExpanded = variant === "pointer";
  const isView = variant === "view";
  const isHidden = !visible || variant === "text";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      aria-hidden="true"
    >
      {/* Trailing Frosted Glass Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isView ? 76 : isExpanded ? 52 : 34,
          height: isView ? 76 : isExpanded ? 52 : 34,
          opacity: isHidden ? 0 : 1,
          scale: pressed ? 0.86 : 1,
          borderColor:
            isView || isExpanded
              ? "rgba(var(--accent-rgb), 0.78)"
              : "rgba(var(--accent-2-rgb), 0.48)",
          backgroundColor: isView
            ? "rgba(var(--accent-rgb), 0.22)"
            : isExpanded
              ? "rgba(var(--accent-rgb), 0.12)"
              : "rgba(255, 255, 255, 0.03)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[2px] flex items-center justify-center shadow-[0_0_24px_rgba(var(--accent-rgb),0.2)]"
      >
        <motion.span
          initial={false}
          animate={{ opacity: isView ? 1 : 0, scale: isView ? 1 : 0.6 }}
          transition={{ duration: 0.16 }}
          className="text-[10px] font-bold uppercase tracking-widest text-white drop-shadow"
        >
          View
        </motion.span>
      </motion.div>

      {/* Crisp Glowing Center Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "linear-gradient(135deg, var(--accent), var(--accent-2))",
        }}
        animate={{
          opacity: isHidden || isView ? 0 : 1,
          scale: pressed ? 1.5 : isExpanded ? 0.55 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full shadow-[0_0_12px_rgba(var(--accent-rgb),0.85)]"
      />
    </div>
  );
};

export default CustomCursor;
