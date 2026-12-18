"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Moon, Palette, RotateCcw, Sparkles, Sun, X } from "lucide-react";
import { PALETTE_PRESETS, useTheme } from "@/context/ThemeContext";

const ThemeCustomizer = () => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const {
    mode,
    presetId,
    customAccent,
    effectiveAccent,
    effectiveAccent2,
    glassIntensity,
    toggleMode,
    setPreset,
    setCustomColors,
    setGlassIntensity,
    resetTheme,
  } = useTheme();

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Customize theme palette"
        aria-expanded={open}
        className="glass-pill h-10 px-3 rounded-full flex items-center gap-2 text-[var(--text-heading)] hover:border-[var(--border-glass-hover)] transition-colors"
      >
        <span
          className="h-3.5 w-3.5 rounded-full ring-2 ring-white/30 shrink-0"
          style={{
            background: `linear-gradient(135deg, ${effectiveAccent}, ${effectiveAccent2})`,
          }}
        />
        <Palette className="h-4 w-4" />
        <span className="hidden xl:inline text-xs font-medium tracking-wide">
          Theme
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel-strong fixed sm:absolute right-4 sm:right-0 top-20 sm:top-full sm:mt-3 w-[calc(100vw-2rem)] sm:w-80 max-w-sm rounded-2xl p-5 z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                <h3 className="text-sm font-semibold text-[var(--text-heading)]">
                  Theme Studio
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close theme customizer"
                className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Toggle */}
            <div className="mb-4">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Appearance
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/10 border border-[var(--border-glass)]">
                <button
                  type="button"
                  onClick={() => mode !== "dark" && toggleMode()}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                    mode === "dark"
                      ? "bg-[var(--accent)] text-white shadow-md"
                      : "text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  Dark
                </button>
                <button
                  type="button"
                  onClick={() => mode !== "light" && toggleMode()}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                    mode === "light"
                      ? "bg-[var(--accent)] text-white shadow-md"
                      : "text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  Light
                </button>
              </div>
            </div>

            {/* Preset Palettes */}
            <div className="mb-4">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Color Palettes
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PALETTE_PRESETS.map((preset) => {
                  const isActive = !customAccent && presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPreset(preset.id)}
                      className={`group flex items-center gap-2.5 px-2.5 py-2 rounded-xl border text-left transition-all ${
                        isActive
                          ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.14)]"
                          : "border-[var(--border-glass)] hover:border-[var(--border-glass-hover)] hover:bg-white/5"
                      }`}
                    >
                      <span
                        className="h-5 w-5 rounded-full shrink-0 flex items-center justify-center ring-1 ring-white/25"
                        style={{
                          background: `linear-gradient(135deg, ${preset.accent}, ${preset.accent2})`,
                        }}
                      >
                        {isActive && <Check className="h-3 w-3 text-white" />}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-heading)] truncate">
                        {preset.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Color Pickers */}
            <div className="mb-4">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Custom Accent
              </span>
              <div className="flex items-center gap-3">
                <label className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border border-[var(--border-glass)] hover:border-[var(--border-glass-hover)] cursor-pointer transition-colors">
                  <input
                    type="color"
                    value={effectiveAccent}
                    onChange={(e) =>
                      setCustomColors(e.target.value, effectiveAccent2)
                    }
                    className="h-6 w-6 rounded-md border-0 bg-transparent cursor-pointer p-0"
                    aria-label="Primary custom accent color"
                  />
                  <span className="text-xs font-mono text-[var(--text-body)] uppercase">
                    {effectiveAccent}
                  </span>
                </label>
                <label className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border border-[var(--border-glass)] hover:border-[var(--border-glass-hover)] cursor-pointer transition-colors">
                  <input
                    type="color"
                    value={effectiveAccent2}
                    onChange={(e) =>
                      setCustomColors(effectiveAccent, e.target.value)
                    }
                    className="h-6 w-6 rounded-md border-0 bg-transparent cursor-pointer p-0"
                    aria-label="Secondary custom accent color"
                  />
                  <span className="text-xs font-mono text-[var(--text-body)] uppercase">
                    {effectiveAccent2}
                  </span>
                </label>
              </div>
            </div>

            {/* Glass Blur Slider */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Glass Frost
                </span>
                <span className="text-[11px] font-mono text-[var(--accent)]">
                  {Math.round(glassIntensity * 16)}px
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={1.5}
                step={0.1}
                value={glassIntensity}
                onChange={(e) => setGlassIntensity(parseFloat(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer"
                aria-label="Glass blur intensity"
              />
            </div>

            {/* Reset Button */}
            <button
              type="button"
              onClick={resetTheme}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-[var(--border-glass)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:border-[var(--border-glass-hover)] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Default
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeCustomizer;
