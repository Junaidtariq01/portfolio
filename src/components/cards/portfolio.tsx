"use client";

import React from "react";
import { projectProps } from "@/types/project";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { GlassCard } from "@/components/ui/MotionPrimitives";

const getBadgeColor = (category: string) => {
  switch (category.toLowerCase()) {
    case "full stack":
      return "bg-[rgba(var(--accent-rgb),0.16)] text-[var(--accent)] border-[rgba(var(--accent-rgb),0.35)]";
    case "frontend":
      return "bg-sky-500/15 text-sky-400 border-sky-500/30";
    case "java application":
      return "bg-amber-500/15 text-amber-400 border-amber-500/30";
    case "mobile":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    case "desktop":
      return "bg-purple-500/15 text-purple-400 border-purple-500/30";
    default:
      return "bg-white/10 text-[var(--text-body)] border-[var(--border-glass)]";
  }
};

const PortfolioCard = ({
  title,
  deployURL,
  gitURL,
  content,
  category,
  thumbnail,
  year,
  technologies,
  isListView = false,
  onSelect,
}: projectProps) => {
  const hasDeploy = Boolean(deployURL && deployURL.trim().length > 0);
  const hasGit = Boolean(gitURL && gitURL.trim().length > 0);

  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (!onSelect) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  };

  if (isListView) {
    return (
      <GlassCard
        layout
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={handleCardKeyDown}
        data-cursor="view"
        aria-label={`View details for ${title}`}
      >
        <div className="flex flex-col md:flex-row gap-0 h-full">
          <div className="relative w-full md:w-72 h-52 md:h-auto shrink-0 overflow-hidden">
            <Image
              src={thumbnail}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 288px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 pointer-events-none" />
          </div>

          <div className="flex-1 p-6 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getBadgeColor(
                    category
                  )}`}
                >
                  {category}
                </span>
                <span className="text-xs text-[var(--text-muted)]">{year}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] opacity-80 group-hover:opacity-100">
                View Details <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <h3 className="text-xl font-bold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors mb-2">
              {title}
            </h3>

            <p className="text-sm leading-6 text-[var(--text-body)] mb-4 flex-grow line-clamp-3">
              {content}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="glass-pill px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-body)] rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              className="flex flex-wrap gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {hasGit && (
                <Link
                  href={gitURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </Link>
              )}
              {hasDeploy && (
                <Link
                  href={deployURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleCardKeyDown}
      data-cursor="view"
      aria-label={`View details for ${title}`}
    >
      <div className="flex flex-col h-full">
        {/* Image Container */}
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={thumbnail}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md ${getBadgeColor(
                category
              )}`}
            >
              {category}
            </span>
          </div>
          <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/45 text-white/90 backdrop-blur-md border border-white/15">
            {year}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors">
              {title}
            </h3>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          <div className="flex-1">
            <p className="text-sm leading-6 text-[var(--text-body)] line-clamp-3">
              {content}
            </p>
            <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] group-hover:underline">
              Click for full details
            </span>
          </div>

          {/* Technologies */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="glass-pill px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-body)] rounded-full"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 5 && (
              <span className="px-2 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                +{technologies.length - 5} more
              </span>
            )}
          </div>

          {/* Actions */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="mt-5 pt-4 border-t border-[var(--border-glass)] flex items-center gap-3"
          >
            {hasGit && (
              <Link
                href={gitURL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass flex-1 py-2 px-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </Link>
            )}
            {hasDeploy && (
              <Link
                href={deployURL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient flex-1 py-2 px-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </GlassCard>
  );
};

export default PortfolioCard;
