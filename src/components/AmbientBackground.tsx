"use client";

import React from "react";

const AmbientBackground = () => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural dot/grid backdrop */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />

      {/* Slowly drifting aurora orbs (pure CSS transform — GPU composited) */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />

      {/* Soft vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(var(--accent-rgb), 0.08), transparent 65%)",
        }}
      />
    </div>
  );
};

export default AmbientBackground;
