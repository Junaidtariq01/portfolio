"use client";

import React from "react";
import { Check, Code2, Laptop, Lightbulb, Palette } from "lucide-react";
import { GlassCard, Reveal } from "@/components/ui/MotionPrimitives";

type ServicesContent = { heading: string; description: string; items: { title: string; description: string; icon: string; features: string[] }[] };
const iconMap = { code: Code2, laptop: Laptop, palette: Palette, idea: Lightbulb };

const Services = ({ content }: { content: ServicesContent }) => {
  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 flex flex-col justify-center items-center w-full"
      aria-labelledby="services-heading"
    >
      <div className="px-4 sm:px-6 lg:px-0 flex flex-col gap-12 w-full lg:w-[85%] max-w-7xl mx-auto">
        {/* Header */}
        <Reveal variant="blur-in" className="flex flex-col gap-4 max-w-xl">
          <span className="glass-pill w-fit px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Services
          </span>

          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-heading)] leading-tight tracking-tight"
          >
            {content.heading}
          </h2>

          <p className="text-sm sm:text-base leading-7 text-[var(--text-body)]">
            {content.description}
          </p>
        </Reveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {content.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Code2;
            return (
              <Reveal
                key={service.title}
                variant="fade-up"
                delay={index * 0.08}
                className="h-full"
              >
                <GlassCard
                  whileHover={{ y: -6 }}
                  className="p-6 sm:p-8 h-full group"
                >
                  <div className="flex flex-col gap-6 h-full">
                    <div
                      className="p-4 rounded-2xl w-fit text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--accent), var(--accent-2))",
                      }}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <div className="space-y-4 flex-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-6 text-[var(--text-body)]">
                        {service.description}
                      </p>
                      <ul className="space-y-2.5 pt-2">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-3 text-sm text-[var(--text-body)]"
                          >
                            <span
                              className="h-5 w-5 rounded-full shrink-0 flex items-center justify-center bg-[rgba(var(--accent-rgb),0.18)] text-[var(--accent)]"
                              aria-hidden="true"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
