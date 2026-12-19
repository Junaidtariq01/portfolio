"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type ThemeMode = "dark" | "light";

export interface PalettePreset {
  id: string;
  name: string;
  accent: string;
  accent2: string;
  accent3: string;
  darkBg: string;
  darkBgSecondary: string;
  lightBg: string;
  lightBgSecondary: string;
}

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: "aurora",
    name: "Aurora Violet",
    accent: "#a855f7",
    accent2: "#22d3ee",
    accent3: "#ec4899",
    darkBg: "#0b0d17",
    darkBgSecondary: "#121526",
    lightBg: "#f5f3ff",
    lightBgSecondary: "#ede9fe",
  },
  {
    id: "ocean",
    name: "Ocean Cyan",
    accent: "#06b6d4",
    accent2: "#3b82f6",
    accent3: "#818cf8",
    darkBg: "#06111c",
    darkBgSecondary: "#0c1d2e",
    lightBg: "#eff6ff",
    lightBgSecondary: "#e0f2fe",
  },
  {
    id: "emerald",
    name: "Emerald Pulse",
    accent: "#10b981",
    accent2: "#2dd4bf",
    accent3: "#38bdf8",
    darkBg: "#061311",
    darkBgSecondary: "#0c211d",
    lightBg: "#ecfdf5",
    lightBgSecondary: "#d1fae5",
  },
  {
    id: "sunset",
    name: "Solar Sunset",
    accent: "#f97316",
    accent2: "#ec4899",
    accent3: "#facc15",
    darkBg: "#120b14",
    darkBgSecondary: "#1e1221",
    lightBg: "#fff7ed",
    lightBgSecondary: "#ffedd5",
  },
  {
    id: "gold",
    name: "Royal Gold",
    accent: "#f59e0b",
    accent2: "#fde047",
    accent3: "#fb923c",
    darkBg: "#0e0e13",
    darkBgSecondary: "#17171f",
    lightBg: "#fefce8",
    lightBgSecondary: "#fef3c7",
  },
  {
    id: "crimson",
    name: "Crimson Neo",
    accent: "#f43f5e",
    accent2: "#c026d3",
    accent3: "#fb7185",
    darkBg: "#110a0f",
    darkBgSecondary: "#1c1018",
    lightBg: "#fff1f2",
    lightBgSecondary: "#ffe4e6",
  },
];

const STORAGE_KEY = "jt-portfolio-theme-v1";

interface ThemeState {
  mode: ThemeMode;
  presetId: string;
  customAccent: string | null;
  customAccent2: string | null;
  glassIntensity: number; // 0.5 (subtle) to 1.5 (ultra frost)
}

const DEFAULT_STATE: ThemeState = {
  mode: "dark",
  presetId: "aurora",
  customAccent: null,
  customAccent2: null,
  glassIntensity: 1,
};

interface ThemeContextValue extends ThemeState {
  activePreset: PalettePreset;
  effectiveAccent: string;
  effectiveAccent2: string;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setPreset: (presetId: string) => void;
  setCustomColors: (accent: string, accent2?: string) => void;
  setGlassIntensity: (value: number) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function hexToRgbTuple(hex: string): string {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `${r}, ${g}, ${b}`;
    }
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `${r}, ${g}, ${b}`;
    }
  }
  return "168, 85, 247";
}

function shiftHueHex(hex: string, deg = 45): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#22d3ee";
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));

  if (d !== 0) {
    switch (max) {
      case r:
        h = ((g - b) / d) % 6;
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  h = (h + deg + 360) % 360;
  const clampedL = Math.min(0.68, Math.max(0.48, l));
  const clampedS = Math.min(0.92, Math.max(0.65, s));

  const c = (1 - Math.abs(2 * clampedL - 1)) * clampedS;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = clampedL - c / 2;

  let r1 = 0,
    g1 = 0,
    b1 = 0;
  if (h < 60) {
    r1 = c;
    g1 = x;
  } else if (h < 120) {
    r1 = x;
    g1 = c;
  } else if (h < 180) {
    g1 = c;
    b1 = x;
  } else if (h < 240) {
    g1 = x;
    b1 = c;
  } else if (h < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`;
}

function applyThemeToDom(state: ThemeState) {
  const preset =
    PALETTE_PRESETS.find((p) => p.id === state.presetId) ?? PALETTE_PRESETS[0];
  const accent = state.customAccent || preset.accent;
  const accent2 =
    state.customAccent2 ||
    (state.customAccent ? shiftHueHex(state.customAccent, 52) : preset.accent2);
  const accent3 = state.customAccent
    ? shiftHueHex(state.customAccent, -45)
    : preset.accent3;

  const isDark = state.mode === "dark";
  const root = document.documentElement;
  root.setAttribute("data-mode", state.mode);
  root.setAttribute("data-preset", state.customAccent ? "custom" : preset.id);
  root.style.colorScheme = state.mode;

  const blurPx = Math.round(16 * state.glassIntensity);
  const blurStrongPx = Math.round(26 * state.glassIntensity);

  root.style.setProperty("--bg-primary", isDark ? preset.darkBg : preset.lightBg);
  root.style.setProperty(
    "--bg-secondary",
    isDark ? preset.darkBgSecondary : preset.lightBgSecondary
  );
  root.style.setProperty("--accent", accent);
  root.style.setProperty("--accent-2", accent2);
  root.style.setProperty("--accent-3", accent3);
  root.style.setProperty("--accent-rgb", hexToRgbTuple(accent));
  root.style.setProperty("--accent-2-rgb", hexToRgbTuple(accent2));
  root.style.setProperty("--accent-3-rgb", hexToRgbTuple(accent3));

  // Backward-compatible tokens used across existing sections
  root.style.setProperty("--text-primary", accent);
  root.style.setProperty("--text-secondary", isDark ? "#f8fafc" : "#0f172a");
  root.style.setProperty("--text-heading", isDark ? "#ffffff" : "#0b1120");
  root.style.setProperty(
    "--text-body",
    isDark ? "rgba(226, 232, 240, 0.8)" : "rgba(30, 41, 59, 0.82)"
  );
  root.style.setProperty(
    "--text-muted",
    isDark ? "rgba(148, 163, 184, 0.85)" : "rgba(71, 85, 105, 0.85)"
  );
  root.style.setProperty("--glass-blur", `${blurPx}px`);
  root.style.setProperty("--glass-blur-strong", `${blurStrongPx}px`);
  root.style.setProperty(
    "--surface-glass",
    isDark
      ? `rgba(255, 255, 255, ${(0.045 * (0.7 + state.glassIntensity * 0.3)).toFixed(3)})`
      : `rgba(255, 255, 255, ${(0.58 + state.glassIntensity * 0.08).toFixed(3)})`
  );
  root.style.setProperty(
    "--surface-glass-strong",
    isDark
      ? `rgba(15, 20, 36, ${(0.62 + state.glassIntensity * 0.1).toFixed(3)})`
      : `rgba(255, 255, 255, ${(0.76 + state.glassIntensity * 0.08).toFixed(3)})`
  );
  root.style.setProperty(
    "--border-glass",
    isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(15, 23, 42, 0.1)"
  );
  root.style.setProperty(
    "--border-glass-hover",
    `rgba(${hexToRgbTuple(accent)}, ${isDark ? "0.45" : "0.5"})`
  );
  root.style.setProperty(
    "--shadow-glass",
    isDark
      ? "0 20px 50px -15px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12)"
      : "0 20px 45px -18px rgba(15, 23, 42, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9)"
  );
  root.style.setProperty(
    "--glass-highlight",
    isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.7)"
  );
  root.style.setProperty(
    "--grid-line",
    isDark ? "rgba(255, 255, 255, 0.035)" : "rgba(15, 23, 42, 0.045)"
  );
}

export function ThemeProvider({ children, defaultTheme }: { children: React.ReactNode; defaultTheme?: Partial<Pick<ThemeState, "mode" | "presetId">> }) {
  const [state, setState] = useState<ThemeState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  // Load saved preferences once on mount
  useEffect(() => {
    const siteDefault: ThemeState = {
      ...DEFAULT_STATE,
      mode: defaultTheme?.mode === "light" ? "light" : "dark",
      presetId: PALETTE_PRESETS.some((preset) => preset.id === defaultTheme?.presetId)
        ? (defaultTheme?.presetId as string)
        : DEFAULT_STATE.presetId,
    };
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ThemeState>;
        const next: ThemeState = {
          mode: parsed.mode === "light" ? "light" : "dark",
          presetId:
            typeof parsed.presetId === "string" &&
            PALETTE_PRESETS.some((p) => p.id === parsed.presetId)
              ? parsed.presetId
              : DEFAULT_STATE.presetId,
          customAccent:
            typeof parsed.customAccent === "string" &&
            /^#[0-9a-fA-F]{6}$/.test(parsed.customAccent)
              ? parsed.customAccent
              : null,
          customAccent2:
            typeof parsed.customAccent2 === "string" &&
            /^#[0-9a-fA-F]{6}$/.test(parsed.customAccent2)
              ? parsed.customAccent2
              : null,
          glassIntensity:
            typeof parsed.glassIntensity === "number" &&
            parsed.glassIntensity >= 0.4 &&
            parsed.glassIntensity <= 1.6
              ? parsed.glassIntensity
              : DEFAULT_STATE.glassIntensity,
        };
        setState(next);
        applyThemeToDom(next);
      } else {
        setState(siteDefault);
        applyThemeToDom(siteDefault);
      }
    } catch {
      setState(siteDefault);
      applyThemeToDom(siteDefault);
    }
    setHydrated(true);
  }, [defaultTheme?.mode, defaultTheme?.presetId]);

  // Apply and persist updates
  useEffect(() => {
    if (!hydrated) return;
    applyThemeToDom(state);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state, hydrated]);

  const setMode = useCallback((mode: ThemeMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const toggleMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      mode: prev.mode === "dark" ? "light" : "dark",
    }));
  }, []);

  const setPreset = useCallback((presetId: string) => {
    setState((prev) => ({
      ...prev,
      presetId,
      customAccent: null,
      customAccent2: null,
    }));
  }, []);

  const setCustomColors = useCallback((accent: string, accent2?: string) => {
    setState((prev) => ({
      ...prev,
      customAccent: accent,
      customAccent2: accent2 ?? shiftHueHex(accent, 52),
    }));
  }, []);

  const setGlassIntensity = useCallback((glassIntensity: number) => {
    setState((prev) => ({
      ...prev,
      glassIntensity: Math.min(1.6, Math.max(0.4, glassIntensity)),
    }));
  }, []);

  const resetTheme = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const activePreset = useMemo(
    () =>
      PALETTE_PRESETS.find((p) => p.id === state.presetId) ?? PALETTE_PRESETS[0],
    [state.presetId]
  );

  const effectiveAccent = state.customAccent || activePreset.accent;
  const effectiveAccent2 =
    state.customAccent2 ||
    (state.customAccent
      ? shiftHueHex(state.customAccent, 52)
      : activePreset.accent2);

  const value = useMemo<ThemeContextValue>(
    () => ({
      ...state,
      activePreset,
      effectiveAccent,
      effectiveAccent2,
      setMode,
      toggleMode,
      setPreset,
      setCustomColors,
      setGlassIntensity,
      resetTheme,
    }),
    [
      state,
      activePreset,
      effectiveAccent,
      effectiveAccent2,
      setMode,
      toggleMode,
      setPreset,
      setCustomColors,
      setGlassIntensity,
      resetTheme,
    ]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
