"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Moon, Sun } from "lucide-react";
import { GlassCard, Reveal } from "@/components/ui/MotionPrimitives";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Python",
  "Django",
  "FastAPI",
  "AWS",
  "Docker",
  "REST API",
  "IoT",
  "Git",
  "Cloudflare",
];

const skillColors = [
  "#38BDF8",
  "#86EFAC",
  "#CBD5E1",
  "#4ADE80",
  "#93C5FD",
  "#FDE68A",
  "#34D399",
  "#FACC15",
  "#F472B6",
  "#C4B5FD",
  "#E879F9",
  "#FB923C",
  "#FDBA74",
  "#A3E635",
  "#22D3EE",
  "#4ADE80",
  "#60A5FA",
];

const carrier = {
  x: 210,
  bottom: 292,
  cargoX: 236,
  maxCargoWidth: 452,
  rowGap: 40,
  crateHeight: 34,
  crateGap: 8,
  bottomPadding: 26,
  topPadding: 14,
};

const getCrateWidth = (skill: string) =>
  Math.max(54, Math.min(118, skill.length * 9 + 28));

const createCargoLayout = (skillList: string[]) => {
  const rows: { name: string; width: number; color: string }[][] = [[]];
  let rowWidth = 0;

  skillList.forEach((name, index) => {
    const width = getCrateWidth(name);
    const nextWidth =
      rowWidth === 0 ? width : rowWidth + carrier.crateGap + width;

    if (nextWidth > carrier.maxCargoWidth && rows[rows.length - 1].length > 0) {
      rows.push([]);
      rowWidth = 0;
    }

    rows[rows.length - 1].push({
      name,
      width,
      color: skillColors[index % skillColors.length],
    });
    rowWidth = rowWidth === 0 ? width : rowWidth + carrier.crateGap + width;
  });

  const cargoTop =
    carrier.bottom -
    carrier.bottomPadding -
    carrier.crateHeight -
    (rows.length - 1) * carrier.rowGap;
  const bedTop = cargoTop - carrier.topPadding;
  const cargoSkills = rows.flatMap((row, rowIndex) => {
    const totalWidth =
      row.reduce((sum, skill) => sum + skill.width, 0) +
      Math.max(0, row.length - 1) * carrier.crateGap;
    let x = carrier.cargoX + (carrier.maxCargoWidth - totalWidth) / 2;

    return row.map((skill) => {
      const cargoSkill = {
        ...skill,
        x,
        y: cargoTop + rowIndex * carrier.rowGap,
      };
      x += skill.width + carrier.crateGap;
      return cargoSkill;
    });
  });

  const cargoRight = Math.max(
    carrier.x + 436,
    ...cargoSkills.map((skill) => skill.x + skill.width + 20)
  );
  const bedRight = Math.min(708, cargoRight);
  const rearWheelX = Math.min(bedRight - 82, 626);
  const middleWheelX = rearWheelX - 106;

  return { cargoSkills, bedTop, bedRight, middleWheelX, rearWheelX };
};

// Deterministic seeded PRNG so SSR and client produce identical stars/meteors
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateSkyAssets() {
  const rand = mulberry32(20260419);

  const stars = Array.from({ length: 120 }).map(() => {
    const type = rand();
    return {
      left: +(rand() * 100).toFixed(2),
      top: +(rand() * 72).toFixed(2),
      size: type > 0.94 ? 3 : type > 0.8 ? 2 : 1.2,
      opacity: +(type > 0.94 ? 0.95 : type > 0.8 ? 0.72 : 0.42).toFixed(2),
      twinkle: rand() < 0.28,
      duration: +(2.4 + rand() * 3.6).toFixed(2),
      delay: +(rand() * 6).toFixed(2),
    };
  });

  const shootingStars = Array.from({ length: 3 }).map(() => ({
    top: +(8 + rand() * 32).toFixed(2),
    left: -12,
    angle: +(12 + rand() * 16).toFixed(2),
    travelX: +(105 + rand() * 25).toFixed(2),
    travelY: +(90 + rand() * 70).toFixed(2),
    duration: +(1.6 + rand() * 0.6).toFixed(2),
    delay: +(2 + rand() * 12).toFixed(2),
    repeatDelay: +(7 + rand() * 9).toFixed(2),
    length: Math.round(90 + rand() * 60),
  }));

  const clouds = Array.from({ length: 3 }).map(() => ({
    top: +(8 + rand() * 26).toFixed(2),
    duration: Math.round(70 + rand() * 40),
    delay: Math.round(rand() * -35),
    scale: +(0.85 + rand() * 0.35).toFixed(2),
  }));

  return { stars, shootingStars, clouds };
}

const SKY_ASSETS = generateSkyAssets();

type SkyMode = "auto" | "day" | "night";

function useDayNightCycle(mode: SkyMode) {
  const [hours, setHours] = useState<number>(21);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setHours(now.getHours() + now.getMinutes() / 60);
    };
    update();
    // Update once per minute instead of every second to avoid wasted re-renders
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return useMemo(() => {
    const sunrise = 6;
    const sunset = 18;
    const naturalIsDay = hours >= sunrise && hours < sunset;

    if (mode === "day") {
      return { isDay: true, progress: 0.42 };
    }
    if (mode === "night") {
      return { isDay: false, progress: 0.38 };
    }

    const progress = naturalIsDay
      ? (hours - sunrise) / (sunset - sunrise)
      : (hours >= sunset ? hours - sunset : hours + (24 - sunset)) / 12;

    return { isDay: naturalIsDay, progress };
  }, [hours, mode]);
}

const Skills: React.FC = () => {
  const [skyMode, setSkyMode] = useState<SkyMode>("auto");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const { cargoSkills, bedTop, bedRight, middleWheelX, rearWheelX } = useMemo(
    () => createCargoLayout(skills),
    []
  );

  const { isDay, progress } = useDayNightCycle(skyMode);

  // Sun / Moon arc position inside viewBox (720 x 500)
  const startX = 70;
  const endX = 640;
  const celestialX = startX + (endX - startX) * progress;
  const horizonY = 185;
  const arcHeight = 115;
  const celestialY = horizonY - Math.sin(progress * Math.PI) * arcHeight;

  const chassisWidth = bedRight - 224 + 2;
  const bedCornerStart = bedRight - 36;

  return (
    <section
      id="skills"
      className="section-wash relative min-h-screen py-20 lg:py-28 flex flex-col justify-center items-center w-full overflow-hidden"
      aria-labelledby="skills-heading"
    >
      {/* Interactive Sky & Road Card Container */}
      <div className="px-4 sm:px-6 lg:px-0 w-full lg:w-[85%] max-w-7xl mx-auto">
        <Reveal variant="fade-up">
          <GlassCard
            spotlight={false}
            className="relative overflow-hidden rounded-[2rem] border border-[var(--border-glass)]"
          >
            {/* Dynamic Sky Backdrop */}
            <div
              className="relative w-full transition-colors duration-700"
              style={{
                background: isDay
                  ? "linear-gradient(180deg, #0ea5e9 0%, #38bdf8 48%, #bae6fd 72%, #1e293b 72%, #0f172a 100%)"
                  : "linear-gradient(180deg, #090d1f 0%, var(--bg-primary) 52%, #131c36 72%, #0a0f1c 72%, #050811 100%)",
              }}
            >
              {/* Stars (pure CSS GPU twinkle — zero JS overhead) */}
              {!isDay && (
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  aria-hidden="true"
                >
                  {SKY_ASSETS.stars.map((star, i) => (
                    <span
                      key={i}
                      className={`absolute rounded-full bg-white ${
                        star.twinkle ? "star-twinkle" : ""
                      }`}
                      style={
                        {
                          left: `${star.left}%`,
                          top: `${star.top}%`,
                          width: `${star.size}px`,
                          height: `${star.size}px`,
                          opacity: star.opacity,
                          boxShadow:
                            star.size > 2
                              ? "0 0 8px rgba(255,255,255,0.9)"
                              : undefined,
                          "--star-opacity": star.opacity,
                          "--star-dur": `${star.duration}s`,
                          "--star-delay": `${star.delay}s`,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              )}

              {/* Drifting Night Clouds (GPU transform) */}
              {!isDay && (
                <div
                  className="absolute inset-0 pointer-events-none overflow-hidden"
                  aria-hidden="true"
                >
                  {SKY_ASSETS.clouds.map((cloud, i) => (
                    <div
                      key={i}
                      className="cloud-drift absolute left-0"
                      style={
                        {
                          top: `${cloud.top}%`,
                          transform: `scale(${cloud.scale})`,
                          "--cloud-dur": `${cloud.duration}s`,
                          "--cloud-delay": `${cloud.delay}s`,
                        } as React.CSSProperties
                      }
                    >
                      <svg
                        width="220"
                        height="84"
                        viewBox="0 0 220 90"
                        opacity="0.32"
                      >
                        <ellipse cx="55" cy="45" rx="42" ry="18" fill="#475569" />
                        <ellipse cx="105" cy="35" rx="50" ry="22" fill="#475569" />
                        <ellipse cx="165" cy="48" rx="45" ry="18" fill="#475569" />
                        <ellipse cx="110" cy="55" rx="80" ry="18" fill="#475569" />
                      </svg>
                    </div>
                  ))}
                </div>
              )}

              {/* Shooting Stars (unique SVG gradient IDs & realistic delays) */}
              {!isDay &&
                SKY_ASSETS.shootingStars.map((star, i) => (
                  <motion.div
                    key={i}
                    className="absolute pointer-events-none"
                    style={{
                      top: `${star.top}%`,
                      left: `${star.left}%`,
                      rotate: `${star.angle}deg`,
                    }}
                    initial={{ x: "0vw", y: 0, opacity: 0 }}
                    animate={{
                      x: ["0vw", `${star.travelX}vw`],
                      y: [0, star.travelY],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                      duration: star.duration,
                      repeat: Infinity,
                      repeatDelay: star.repeatDelay,
                      delay: star.delay,
                      ease: "easeOut",
                    }}
                    aria-hidden="true"
                  >
                    <svg width={star.length + 20} height="28" overflow="visible">
                      <defs>
                        <linearGradient id={`shooting-grad-${i}`}>
                          <stop offset="0%" stopColor="transparent" />
                          <stop offset="100%" stopColor="#ffffff" />
                        </linearGradient>
                      </defs>
                      <line
                        x1="0"
                        y1="14"
                        x2={star.length}
                        y2="14"
                        stroke={`url(#shooting-grad-${i})`}
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                      <circle
                        cx={star.length}
                        cy="14"
                        r="5"
                        fill="white"
                        opacity="0.28"
                      />
                      <circle cx={star.length} cy="14" r="2.2" fill="white" />
                    </svg>
                  </motion.div>
                ))}

              {/* Road & GPU-composited Dashes */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] min-h-[120px] overflow-hidden"
                aria-hidden="true"
              >
                <div className="absolute inset-x-0 top-0 h-2 bg-white/15" />
                <div
                  className="road-dash-scroll absolute left-0 -right-[168px] top-[46%] h-1.5"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, rgba(255,255,255,0.6) 0 96px, transparent 96px 168px)",
                    backgroundSize: "168px 6px",
                  }}
                />
              </div>

              {/* Inner Grid Content */}
              <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10">
                {/* Left Text + Interactive Skill Chips */}
                <div className="flex flex-col gap-5 max-w-lg w-full">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] border backdrop-blur-md ${
                        isDay
                          ? "bg-slate-900/15 border-slate-900/20 text-slate-900"
                          : "bg-white/10 border-white/15 text-white"
                      }`}
                    >
                      Technical Expertise
                    </span>

                    {/* Sky Mode Toggle */}
                    <div
                      className="inline-flex items-center gap-1 p-1 rounded-full bg-black/25 backdrop-blur-md border border-white/15"
                      role="group"
                      aria-label="Sky theme toggle"
                    >
                      {(
                        [
                          { id: "auto", label: "Auto", icon: Clock },
                          { id: "day", label: "Day", icon: Sun },
                          { id: "night", label: "Night", icon: Moon },
                        ] as const
                      ).map(({ id, label, icon: Icon }) => {
                        const active = skyMode === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setSkyMode(id)}
                            title={`${label} sky`}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                              active
                                ? "bg-white text-slate-900 shadow-sm"
                                : "text-white/75 hover:text-white"
                            }`}
                          >
                            <Icon className="w-3 h-3" />
                            <span className="hidden sm:inline">{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <h2
                    id="skills-heading"
                    className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight ${
                      isDay ? "text-slate-900" : "text-white"
                    }`}
                  >
                    Skills &amp;{" "}
                    <span
                      className={
                        isDay
                          ? "text-sky-900 underline decoration-sky-500/60"
                          : "text-gradient"
                      }
                    >
                      Technologies
                    </span>
                  </h2>

                  <p
                    className={`text-sm sm:text-base leading-6 ${
                      isDay ? "text-slate-800/85" : "text-white/75"
                    }`}
                  >
                    Hover any skill to highlight its crate on the carrier—from
                    modern React frontends to scalable APIs, AI pipelines, and
                    cloud deployments.
                  </p>

                  {/* Interactive Skill Pill Cloud */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {skills.map((skill, idx) => {
                      const isHovered = hoveredSkill === skill;
                      const color = skillColors[idx % skillColors.length];
                      return (
                        <button
                          key={skill}
                          type="button"
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          onFocus={() => setHoveredSkill(skill)}
                          onBlur={() => setHoveredSkill(null)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border transition-all duration-200 ${
                            isHovered
                              ? "scale-105 text-slate-950 shadow-lg"
                              : isDay
                                ? "bg-white/60 border-slate-900/15 text-slate-900 hover:bg-white/90"
                                : "bg-white/10 border-white/15 text-white/90 hover:bg-white/20"
                          }`}
                          style={
                            isHovered
                              ? { backgroundColor: color, borderColor: color }
                              : undefined
                          }
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Animated SVG Truck Scene */}
                <div
                  className="w-full lg:w-[580px] h-[340px] sm:h-[400px] lg:h-[430px] relative shrink-0"
                  aria-label="Animated truck carrying technical skills"
                >
                  <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 720 500"
                    fill="none"
                    role="img"
                    aria-labelledby="skills-truck-title"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <title id="skills-truck-title">
                      Mastering Skills, One Step at a Time
                    </title>

                    <defs>
                      <radialGradient
                        id="sunCorona"
                        cx="50%"
                        cy="50%"
                        r="50%"
                      >
                        <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.85" />
                        <stop offset="28%" stopColor="#FDE047" stopOpacity="0.45" />
                        <stop offset="56%" stopColor="#FB923C" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient
                        id="sunPhotosphere"
                        cx="42%"
                        cy="38%"
                        r="62%"
                      >
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="26%" stopColor="#FEF9C3" />
                        <stop offset="58%" stopColor="#FDE047" />
                        <stop offset="84%" stopColor="#F59E0B" />
                        <stop offset="100%" stopColor="#EA580C" />
                      </radialGradient>
                      <radialGradient
                        id="sunChromosphere"
                        cx="50%"
                        cy="50%"
                        r="50%"
                      >
                        <stop offset="68%" stopColor="#FACC15" stopOpacity="0" />
                        <stop offset="88%" stopColor="#FB923C" stopOpacity="0.48" />
                        <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
                      </radialGradient>
                      <clipPath id="sunClip">
                        <circle cx="0" cy="0" r="30" />
                      </clipPath>
                      <filter
                        id="sunGlow"
                        x="-120%"
                        y="-120%"
                        width="340%"
                        height="340%"
                      >
                        <feGaussianBlur stdDeviation="7" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <linearGradient id="truckCabGrad" x1="0" x2="1">
                        <stop offset="0%" stopColor="#E94F37" />
                        <stop offset="48%" stopColor="#F97316" />
                        <stop offset="100%" stopColor="#B91C1C" />
                      </linearGradient>
                      <linearGradient id="bedMetal" x1="0" x2="1" y1="0" y2="1">
                        <stop offset="0%" stopColor="#475569" />
                        <stop offset="52%" stopColor="#1F2937" />
                        <stop offset="100%" stopColor="#111827" />
                      </linearGradient>
                      <linearGradient
                        id="windowGlass"
                        x1="0"
                        x2="1"
                        y1="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#BAE6FD"
                          stopOpacity="0.95"
                        />
                        <stop
                          offset="48%"
                          stopColor="#38BDF8"
                          stopOpacity="0.66"
                        />
                        <stop
                          offset="100%"
                          stopColor="#0F172A"
                          stopOpacity="0.9"
                        />
                      </linearGradient>
                      <radialGradient
                        id="headlightGlow"
                        cx="50%"
                        cy="50%"
                        r="50%"
                      >
                        <stop offset="0%" stopColor="#FEF3C7" />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient
                        id="moonHalo"
                        cx="50%"
                        cy="50%"
                        r="50%"
                      >
                        <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.34" />
                        <stop offset="45%" stopColor="#93C5FD" stopOpacity="0.14" />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient
                        id="moonSurface"
                        cx="28%"
                        cy="36%"
                        r="72%"
                      >
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="38%" stopColor="#E2E8F0" />
                        <stop offset="72%" stopColor="#CBD5E1" />
                        <stop offset="100%" stopColor="#94A3B8" />
                      </radialGradient>
                      <radialGradient
                        id="moonEarthshine"
                        cx="35%"
                        cy="40%"
                        r="70%"
                      >
                        <stop offset="0%" stopColor="#334155" stopOpacity="0.48" />
                        <stop offset="65%" stopColor="#1E293B" stopOpacity="0.58" />
                        <stop offset="100%" stopColor="#0F172A" stopOpacity="0.72" />
                      </radialGradient>
                      <clipPath id="moonClip">
                        <circle cx="0" cy="0" r="32" />
                      </clipPath>
                      <mask id="moonCrescentMask">
                        <rect x="-40" y="-40" width="80" height="80" fill="black" />
                        <circle cx="0" cy="0" r="32" fill="white" />
                        <circle cx="13" cy="-8" r="27" fill="black" />
                      </mask>
                      <filter
                        id="softShadow"
                        x="-20%"
                        y="-20%"
                        width="140%"
                        height="150%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="18"
                          stdDeviation="12"
                          floodColor="#020617"
                          floodOpacity="0.45"
                        />
                      </filter>
                    </defs>

                    {/* Realistic Sun with Corona, Soft Rays & Solar Photosphere */}
                    {isDay && (
                      <g transform={`translate(${celestialX} ${celestialY})`}>
                        {/* Outer Corona Halo */}
                        <motion.circle
                          r="92"
                          fill="url(#sunCorona)"
                          animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
                          transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "center",
                          }}
                        />

                        {/* Slowly Rotating Subtle Solar Rays */}
                        <motion.g
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 80,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "center",
                          }}
                          opacity="0.3"
                        >
                          {Array.from({ length: 12 }).map((_, i) => (
                            <path
                              key={i}
                              d={
                                i % 2 === 0
                                  ? "M0 -34 L3.5 -70 L0 -76 L-3.5 -70 Z"
                                  : "M0 -34 L2.4 -54 L0 -60 L-2.4 -54 Z"
                              }
                              fill="#FEF08A"
                              transform={`rotate(${i * 30})`}
                            />
                          ))}
                        </motion.g>

                        {/* Chromosphere Rim Glow */}
                        <circle r="39" fill="url(#sunChromosphere)" />

                        {/* Main Photosphere Sphere */}
                        <g filter="url(#sunGlow)">
                          <circle r="30" fill="url(#sunPhotosphere)" />
                        </g>

                        {/* Subtle Solar Granulation / Convection Texture */}
                        <g clipPath="url(#sunClip)" opacity="0.22">
                          <ellipse cx="-10" cy="-9" rx="9" ry="6" fill="#FFFFFF" />
                          <ellipse cx="11" cy="7" rx="8" ry="5" fill="#F97316" />
                          <ellipse cx="-14" cy="12" rx="7" ry="4.5" fill="#EA580C" />
                          <circle cx="9" cy="-14" r="5" fill="#FEF08A" />
                          <circle cx="0" cy="2" r="11" fill="#FFFFFF" opacity="0.35" />
                          <ellipse cx="17" cy="-3" rx="5.5" ry="4" fill="#EA580C" />
                          <circle cx="-4" cy="-18" r="3.5" fill="#F59E0B" />
                        </g>

                        {/* Crisp sunlit rim */}
                        <circle
                          r="29.6"
                          fill="none"
                          stroke="#FFFBEB"
                          strokeWidth="0.9"
                          opacity="0.55"
                        />
                      </g>
                    )}

                    {/* Day Clouds */}
                    {isDay &&
                      [
                        { cx: 110, cy: 78 },
                        { cx: 310, cy: 52 },
                        { cx: 520, cy: 90 },
                      ].map((cloud, i) => (
                        <motion.g
                          key={i}
                          animate={{ x: [-18, 18, -18] }}
                          transition={{
                            duration: 12 + i * 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          opacity={0.9}
                        >
                          <ellipse
                            cx={cloud.cx}
                            cy={cloud.cy}
                            rx="24"
                            ry="13"
                            fill="white"
                          />
                          <ellipse
                            cx={cloud.cx + 20}
                            cy={cloud.cy}
                            rx="22"
                            ry="12"
                            fill="white"
                          />
                          <ellipse
                            cx={cloud.cx + 10}
                            cy={cloud.cy - 9}
                            rx="18"
                            ry="11"
                            fill="white"
                          />
                        </motion.g>
                      ))}

                    {/* Realistic Crescent Moon with Earthshine & Craters */}
                    {!isDay && (
                      <g transform={`translate(${celestialX} ${celestialY})`}>
                        {/* Soft Atmospheric Halo */}
                        <motion.circle
                          r="74"
                          fill="url(#moonHalo)"
                          animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
                          transition={{
                            duration: 5.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "center",
                          }}
                        />

                        {/* Faint Earthshine Sphere (dark side visible against night sky) */}
                        <circle
                          r="32"
                          fill="url(#moonEarthshine)"
                          stroke="rgba(226, 232, 240, 0.16)"
                          strokeWidth="0.7"
                        />

                        {/* Illuminated Crescent Surface with Realistic Maria & Craters */}
                        <g mask="url(#moonCrescentMask)">
                          <circle r="32" fill="url(#moonSurface)" />

                          {/* Lunar maria (subtle shaded basins) */}
                          <g clipPath="url(#moonClip)" opacity="0.34">
                            <ellipse
                              cx="-14"
                              cy="-6"
                              rx="10"
                              ry="8"
                              transform="rotate(-18 -14 -6)"
                              fill="#64748B"
                            />
                            <ellipse
                              cx="-18"
                              cy="10"
                              rx="8.5"
                              ry="6"
                              transform="rotate(22 -18 10)"
                              fill="#475569"
                            />
                            <ellipse
                              cx="-5"
                              cy="21"
                              rx="9"
                              ry="5"
                              fill="#64748B"
                            />
                            <circle cx="-22" cy="1" r="4.5" fill="#475569" />
                          </g>

                          {/* Detailed Impact Craters with soft rim highlights */}
                          <g clipPath="url(#moonClip)">
                            <circle
                              cx="-16"
                              cy="-13"
                              r="4.2"
                              fill="#94A3B8"
                              opacity="0.48"
                            />
                            <circle
                              cx="-16.8"
                              cy="-13.6"
                              r="3.2"
                              fill="#CBD5E1"
                              opacity="0.35"
                            />
                            <circle
                              cx="-22"
                              cy="6"
                              r="3"
                              fill="#64748B"
                              opacity="0.42"
                            />
                            <circle
                              cx="-10"
                              cy="16"
                              r="4.8"
                              fill="#94A3B8"
                              opacity="0.42"
                            />
                            <circle
                              cx="-10.9"
                              cy="15.2"
                              r="3.6"
                              fill="#E2E8F0"
                              opacity="0.28"
                            />
                            <circle
                              cx="-12"
                              cy="2"
                              r="2"
                              fill="#64748B"
                              opacity="0.45"
                            />
                            <circle
                              cx="-2"
                              cy="25"
                              r="2.4"
                              fill="#64748B"
                              opacity="0.38"
                            />
                            <circle
                              cx="-25"
                              cy="-3"
                              r="1.8"
                              fill="#475569"
                              opacity="0.42"
                            />
                            <circle
                              cx="-19"
                              cy="19"
                              r="1.6"
                              fill="#64748B"
                              opacity="0.38"
                            />
                          </g>

                          {/* Soft inner crescent rim glow */}
                          <circle
                            r="31.5"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="1.1"
                            opacity="0.45"
                          />
                        </g>
                      </g>
                    )}

                    {/* Ambient motion lines */}
                    <motion.g
                      animate={{ x: [-20, 20, -20] }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      opacity="0.32"
                    >
                      <path
                        d="M-30 276 C70 230 150 248 226 218 C306 186 378 206 446 178 C540 140 632 158 760 112"
                        stroke="var(--accent-2)"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M-20 326 C96 284 172 300 266 268 C352 238 418 260 500 226 C594 188 650 204 760 164"
                        stroke="var(--accent)"
                        strokeWidth="1.4"
                      />
                    </motion.g>

                    {/* Cargo Truck */}
                    <motion.g
                      filter="url(#softShadow)"
                      animate={{ y: [0, -2, 0, 1.5, 0] }}
                      transition={{
                        duration: 1.9,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <g transform="translate(34 140) scale(0.9)">
                        <ellipse
                          cx="310"
                          cy="364"
                          rx="312"
                          ry="22"
                          fill="#020617"
                          opacity="0.68"
                        />
                        <ellipse
                          cx="168"
                          cy="366"
                          rx="58"
                          ry="10"
                          fill="#020617"
                          opacity="0.7"
                        />
                        <ellipse
                          cx={middleWheelX}
                          cy="366"
                          rx="58"
                          ry="10"
                          fill="#020617"
                          opacity="0.7"
                        />
                        <ellipse
                          cx={rearWheelX}
                          cy="366"
                          rx="58"
                          ry="6"
                          fill="#020617"
                          opacity="0.7"
                        />

                        {/* Cargo Bed */}
                        <path
                          d={`M210 ${bedTop} H${bedCornerStart} C${bedRight - 16} ${bedTop} ${bedRight} ${
                            bedTop + 16
                          } ${bedRight} ${bedTop + 38} V292 H210 Z`}
                          fill="url(#bedMetal)"
                        />
                        <path
                          d={`M224 ${bedTop + 18} H${bedRight - 20} V${bedTop + 46} H224 Z`}
                          fill="#94A3B8"
                          opacity="0.2"
                        />
                        <path
                          d={`M210 292 H${bedRight - 2} V318 H210 Z`}
                          fill="#0F172A"
                        />
                        <path
                          d={`M212 ${bedTop} H${bedRight - 4}`}
                          stroke="#CBD5E1"
                          strokeWidth="3"
                          opacity="0.35"
                        />

                        {/* Skill Crates (interactive highlight) */}
                        {cargoSkills.map((skill, index) => {
                          const isActive = hoveredSkill === skill.name;
                          const isDimmed = hoveredSkill !== null && !isActive;
                          return (
                            <motion.g
                              key={skill.name}
                              animate={{
                                y: isActive
                                  ? -10
                                  : [0, index % 2 === 0 ? -3 : 3, 0],
                                scale: isActive ? 1.08 : 1,
                                opacity: isDimmed ? 0.35 : 1,
                              }}
                              transition={
                                isActive
                                  ? { duration: 0.2 }
                                  : {
                                      duration: 2.5 + index * 0.06,
                                      repeat: Infinity,
                                      ease: "easeInOut",
                                      delay: index * 0.06,
                                    }
                              }
                              style={{
                                transformBox: "fill-box",
                                transformOrigin: "center",
                                cursor: "pointer",
                              }}
                              onMouseEnter={() => setHoveredSkill(skill.name)}
                              onMouseLeave={() => setHoveredSkill(null)}
                            >
                              <rect
                                x={skill.x}
                                y={skill.y}
                                width={skill.width}
                                height="34"
                                rx="7"
                                fill={isActive ? skill.color : "#0F172A"}
                                stroke={skill.color}
                                strokeWidth={isActive ? "2.4" : "1.5"}
                              />
                              <rect
                                x={skill.x + 5}
                                y={skill.y + 5}
                                width={skill.width - 10}
                                height="7"
                                rx="3.5"
                                fill={isActive ? "#ffffff" : skill.color}
                                opacity="0.28"
                              />
                              <text
                                x={skill.x + skill.width / 2}
                                y={skill.y + 23}
                                textAnchor="middle"
                                fontSize="13"
                                fontWeight="700"
                                fill={isActive ? "#020617" : skill.color}
                              >
                                {skill.name}
                              </text>
                            </motion.g>
                          );
                        })}

                        {/* Cab */}
                        <path
                          d="M76 226 C76 185 103 150 145 143 L205 132 C230 127 252 146 252 172 V292 H76 Z"
                          fill="url(#truckCabGrad)"
                        />
                        <path
                          d="M116 168 C124 158 141 151 158 150 L199 145 C215 143 228 155 228 171 V213 H104 V195 C104 184 108 174 116 168 Z"
                          fill="url(#windowGlass)"
                        />
                        <path
                          d="M162 151 L162 213"
                          stroke="#0F172A"
                          strokeWidth="5"
                          opacity="0.55"
                        />
                        <path
                          d="M88 248 H252 V318 H72 V278 C72 262 76 252 88 248 Z"
                          fill={isDay ? "#C2410C" : "#EA580C"}
                        />
                        <path
                          d="M76 226 H252 V252 H88 C80 252 76 244 76 226 Z"
                          fill={isDay ? "#FB923C" : "#F97316"}
                          opacity="0.45"
                        />
                        <rect
                          x="66"
                          y="294"
                          width="126"
                          height="22"
                          rx="7"
                          fill="#111827"
                        />
                        <rect
                          x="224"
                          y="292"
                          width={chassisWidth}
                          height="28"
                          rx="7"
                          fill="#111827"
                        />

                        {/* Headlight */}
                        <rect
                          x="78"
                          y="258"
                          width="22"
                          height="18"
                          rx="5"
                          fill={isDay ? "#FDE68A" : "#FFF8B5"}
                        />
                        <motion.ellipse
                          cx="78"
                          cy="267"
                          rx={isDay ? 36 : 70}
                          ry={isDay ? 22 : 40}
                          fill="url(#headlightGlow)"
                          animate={{ opacity: isDay ? 0.38 : [0.45, 0.88, 0.45] }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                        />

                        {/* Wheels */}
                        {[168, middleWheelX, rearWheelX].map((wx) => (
                          <g key={wx}>
                            <animateTransform
                              attributeName="transform"
                              type="rotate"
                              from={`0 ${wx} 318`}
                              to={`-360 ${wx} 318`}
                              dur="1.55s"
                              repeatCount="indefinite"
                            />
                            <circle cx={wx} cy="318" r="48" fill="#020617" />
                            <circle
                              cx={wx}
                              cy="318"
                              r="42"
                              fill="none"
                              stroke="#1F2937"
                              strokeWidth="8"
                              strokeDasharray="10 9"
                            />
                            <circle cx={wx} cy="318" r="31" fill="#475569" />
                            <circle cx={wx} cy="318" r="11" fill="#CBD5E1" />
                            <path
                              d={`M${wx} 287 V349 M${wx - 31} 318 H${wx + 31} M${
                                wx - 22
                              } 296 L${wx + 22} 340 M${wx + 22} 296 L${
                                wx - 22
                              } 340`}
                              stroke="#E5E7EB"
                              strokeWidth="3"
                              opacity="0.65"
                            />
                          </g>
                        ))}
                      </g>
                    </motion.g>

                    {/* Wind streaks */}
                    <motion.g
                      animate={{ x: [16, 120], opacity: [0, 0.36, 0] }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      transform="translate(34 140) scale(0.9)"
                    >
                      <path
                        d="M82 284 C44 278 18 270 -20 260"
                        stroke="#CBD5E1"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M120 304 C78 308 44 316 -6 334"
                        stroke="#CBD5E1"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </motion.g>
                  </svg>
                </div>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
