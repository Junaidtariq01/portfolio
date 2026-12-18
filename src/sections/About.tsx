"use client";

import Image from "next/image";
import { Calendar, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
  GlassCard,
  MagneticButton,
  Reveal,
} from "@/components/ui/MotionPrimitives";

const stats = [
  {
    id: "years-of-experience",
    value: 2,
    suffix: "+",
    label: "Years of experience",
    description: "Shipping full-stack web apps & AI integrations",
    icon: Calendar,
  },
  {
    id: "projects-done",
    value: 10,
    suffix: "+",
    label: "Projects completed",
    description: "From MERN platforms to agentic AI workflows",
    icon: ShoppingBag,
  },
];

const About = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="section-wash relative py-20 lg:py-28 flex flex-col gap-12 lg:gap-16 justify-center items-center w-full"
      aria-labelledby="about-heading"
    >
      <div className="px-4 sm:px-6 lg:px-0 flex flex-col gap-12 lg:gap-16 lg:flex-row-reverse items-center justify-between w-full lg:w-[85%] max-w-7xl mx-auto">
        {/* Text Content */}
        <Reveal variant="fade-left" className="flex flex-col gap-6 max-w-xl">
          <span className="glass-pill w-fit px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            About Me
          </span>

          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-heading)] leading-tight tracking-tight"
          >
            Engineering with{" "}
            <span className="text-gradient">Precision &amp; Creativity</span>
          </h2>

          <p className="text-sm sm:text-base leading-7 text-[var(--text-body)]">
            From UI/UX design to server logic and databases, I architect and
            develop end-to-end solutions that are performant, maintainable, and
            user-focused—bridging creative interfaces with rock-solid technical
            foundations.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {["Clean Architecture", "Responsive UX", "AI Workflows", "Fast APIs"].map(
              (trait) => (
                <span
                  key={trait}
                  className="glass-pill px-3.5 py-1.5 rounded-full text-xs font-medium text-[var(--text-body)]"
                >
                  {trait}
                </span>
              )
            )}
          </div>

          <div className="pt-2">
            <MagneticButton
              onClick={scrollToContact}
              ariaLabel="Connect with Junaid Tariq"
              className="btn-gradient h-12 px-7 rounded-full text-sm font-bold inline-flex items-center gap-2"
            >
              <span>Let&apos;s Collaborate</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </Reveal>

        {/* Image Section */}
        <Reveal variant="scale-in" delay={0.1} className="w-full max-w-[520px]">
          <GlassCard className="p-4 sm:p-6">
            <div className="relative aspect-[568/554] w-full max-h-[440px] mx-auto">
              <Image
                fill
                sizes="(max-width: 768px) 90vw, 500px"
                src="/images/about-desktop.webp"
                alt="Junaid Tariq — Full Stack Engineer working on code and interfaces"
                className="object-contain drop-shadow-xl"
              />
            </div>
          </GlassCard>
        </Reveal>
      </div>

      {/* Stats Glass Cards */}
      <div className="px-4 sm:px-6 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-6 w-full lg:w-[85%] max-w-7xl mx-auto">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Reveal
              key={stat.id}
              variant="fade-up"
              delay={index * 0.1}
              className="h-full"
            >
              <GlassCard
                className="p-6 sm:p-8 h-full"
                role="region"
                aria-labelledby={stat.id}
              >
                <div className="flex items-center gap-5">
                  <div
                    className="p-4 rounded-2xl text-white shrink-0 shadow-lg"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent), var(--accent-2))",
                    }}
                    aria-hidden="true"
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3
                      id={stat.id}
                      className="text-4xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight"
                    >
                      <AnimatedCounter targetValue={stat.value} />
                      <span className="text-gradient">{stat.suffix}</span>
                    </h3>
                    <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)] mt-1">
                      {stat.label}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default About;
