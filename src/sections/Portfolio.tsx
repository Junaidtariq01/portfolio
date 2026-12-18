"use client";

import PortfolioCard from "@/components/cards/portfolio";
import ProjectModal from "@/components/ProjectModal";
import { projects } from "@/static/portfolio";
import type { projectProps } from "@/types/project";
import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Grid, List, X } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

const Portfolio = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isGridView, setIsGridView] = useState(true);
  const [selectedProject, setSelectedProject] = useState<projectProps | null>(
    null
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.content.toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const activeIndex = useMemo(() => {
    if (!selectedProject) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProject.id);
  }, [filteredProjects, selectedProject]);

  const handlePrev = () => {
    if (filteredProjects.length === 0 || activeIndex === -1) return;
    const prevIdx =
      (activeIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[prevIdx]);
  };

  const handleNext = () => {
    if (filteredProjects.length === 0 || activeIndex === -1) return;
    const nextIdx = (activeIndex + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative py-20 lg:py-28 flex justify-center items-center w-full"
    >
      <div className="w-full px-4 sm:px-6 lg:px-0 lg:w-[85%] max-w-7xl mx-auto">
        <Reveal variant="blur-in" className="flex flex-col gap-4 max-w-xl">
          <span className="glass-pill w-fit px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Portfolio
          </span>
          <h2
            id="portfolio-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-heading)] leading-tight tracking-tight"
          >
            Selected <span className="text-gradient">Latest Work</span>
          </h2>
          <p className="text-sm sm:text-base leading-7 text-[var(--text-body)]">
            Explore full-stack platforms, AI-driven automation tools, and
            desktop applications built with modern engineering practices.
          </p>
        </Reveal>

        {/* Glass Toolbar: Search, Filter Pills, View Toggle */}
        <Reveal variant="fade-up" delay={0.1} className="mt-10">
          <div className="glass-panel rounded-2xl p-3 sm:p-4 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none" />
              <input
                type="text"
                placeholder="Search projects or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search portfolio projects"
                className="glass-input w-full px-4 py-2.5 pl-10 pr-9 rounded-xl text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sliding Category Filters */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-[var(--text-body)] hover:text-[var(--text-heading)] hover:bg-white/10"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-filter-pill"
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
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-1.5 self-end lg:self-auto glass-pill p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setIsGridView(true)}
                className={`p-2 rounded-lg transition-colors ${
                  isGridView
                    ? "bg-[var(--accent)] text-white shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                }`}
                aria-label="Grid view"
                aria-pressed={isGridView}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsGridView(false)}
                className={`p-2 rounded-lg transition-colors ${
                  !isGridView
                    ? "bg-[var(--accent)] text-white shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                }`}
                aria-label="List view"
                aria-pressed={!isGridView}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Projects Grid/List with AnimatePresence */}
        <motion.div
          layout
          className={`mt-10 ${
            isGridView
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              : "flex flex-col gap-5"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((item) => (
              <PortfolioCard
                key={item.id}
                {...item}
                isListView={!isGridView}
                onSelect={() => setSelectedProject(item)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
            <p className="text-[var(--text-body)] mb-3">
              No projects found matching your search criteria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="btn-glass px-5 py-2 rounded-full text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Details Window */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        currentIndex={activeIndex >= 0 ? activeIndex : 0}
        totalCount={filteredProjects.length}
      />
    </section>
  );
};

export default Portfolio;
