"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import type { projectProps } from "@/types/project";

interface ProjectModalProps {
  project: projectProps | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

const getBadgeClass = (category: string) => {
  switch (category.toLowerCase()) {
    case "full stack":
      return "bg-[rgba(var(--accent-rgb),0.2)] text-[var(--accent)] border-[rgba(var(--accent-rgb),0.4)]";
    case "frontend":
      return "bg-sky-500/20 text-sky-300 border-sky-500/35";
    case "java application":
      return "bg-amber-500/20 text-amber-300 border-amber-500/35";
    default:
      return "bg-white/10 text-[var(--text-body)] border-[var(--border-glass)]";
  }
};

const ProjectModal = ({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProjectModalProps) => {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && totalCount > 1) onPrev();
      if (e.key === "ArrowRight" && totalCount > 1) onNext();
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose, onPrev, onNext, totalCount]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.93, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: 16, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative w-full max-w-3xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col my-auto"
          >
            {/* Top Bar / Window Controls */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-glass)] bg-white/[0.03] shrink-0">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-xs font-medium text-[var(--text-muted)]">
                  Project {currentIndex + 1} of {totalCount}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {totalCount > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous project"
                      className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-white/10 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next project"
                      className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-white/10 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1">
              {/* Hero Image */}
              <div className="relative w-full h-56 sm:h-72 md:h-80 overflow-hidden bg-black/30">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${getBadgeClass(
                      project.category
                    )}`}
                  >
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-black/50 text-white/90 backdrop-blur-md border border-white/15">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-2)]" />
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h2
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight"
                  >
                    {project.title}
                  </h2>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    Overview
                  </h3>
                  <p className="text-sm sm:text-base leading-7 text-[var(--text-body)]">
                    {project.content}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)] inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="glass-pill px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-heading)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-[var(--border-glass)] flex flex-wrap gap-3">
                  {project.gitURL && project.gitURL.trim().length > 0 && (
                    <Link
                      href={project.gitURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass h-11 px-6 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Source Code</span>
                    </Link>
                  )}
                  {project.deployURL && project.deployURL.trim().length > 0 && (
                    <Link
                      href={project.deployURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient h-11 px-6 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Demo</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
