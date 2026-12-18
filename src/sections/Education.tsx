"use client";

import { motion } from "framer-motion";
import { education } from "@/static/education";
import type { Education as EducationItem } from "@/static/education";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { GlassCard, Reveal } from "@/components/ui/MotionPrimitives";

const Education = () => {
  return (
    <section
      id="education"
      className="section-wash relative py-20 lg:py-28 flex justify-center items-center w-full"
      aria-labelledby="education-heading"
    >
      <div className="px-4 sm:px-6 lg:px-0 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 w-full lg:w-[85%] max-w-7xl mx-auto">
        {/* Text Content */}
        <Reveal variant="fade-right" className="flex flex-col gap-5 max-w-md">
          <span className="glass-pill w-fit px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Education
          </span>

          <h2
            id="education-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-heading)] leading-tight tracking-tight"
          >
            My Learning <span className="text-gradient">Journey</span>
          </h2>

          <p className="text-sm sm:text-base leading-7 text-[var(--text-body)]">
            My academic foundation and continuous exploration across software
            engineering, AI systems, and IoT architecture.
          </p>
        </Reveal>

        {/* Timeline Section */}
        <div className="w-full lg:max-w-2xl relative">
          {/* Animated Vertical Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background:
                "linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 100%)",
            }}
            className="absolute left-4 top-2 bottom-2 w-0.5 origin-top opacity-70"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {education.map((edu: EducationItem, index: number) => (
              <Reveal
                key={edu.degree}
                variant="fade-left"
                delay={index * 0.12}
                className="relative pl-12"
              >
                {/* Pulsing Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-8 -translate-x-1/2 flex h-4 w-4 items-center justify-center"
                >
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-3 w-3 ring-4 ring-[var(--bg-primary)]"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                </span>

                <GlassCard className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    <div
                      className="p-3.5 rounded-2xl text-white shrink-0 shadow-lg"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--accent), var(--accent-2))",
                      }}
                    >
                      <GraduationCap className="w-7 h-7" />
                    </div>

                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--text-heading)]">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-semibold text-[var(--accent)] mt-1">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                        <span className="glass-pill px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                          {edu.location}
                        </span>
                        <span className="glass-pill px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                          {edu.year}
                        </span>
                      </div>

                      {edu.description && (
                        <p className="text-sm leading-6 text-[var(--text-body)]">
                          {edu.description}
                        </p>
                      )}

                      {edu.achievements && edu.achievements.length > 0 && (
                        <ul className="space-y-2 pt-2">
                          {edu.achievements.map((achievement) => (
                            <li
                              key={achievement}
                              className="flex items-start gap-2.5 text-sm text-[var(--text-body)]"
                            >
                              <Award className="w-4 h-4 text-[var(--accent-2)] shrink-0 mt-0.5" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
