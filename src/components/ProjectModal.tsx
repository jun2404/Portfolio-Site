import React, { useEffect } from 'react';
import { Project, PORTFOLIO_DATA } from '../data/portfolioData';
import { X, ArrowUpRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const KEEP_UPPER = new Set(['SEO', 'AI', 'GTM', 'D2C', 'SKU', 'IN', 'LATCANZ']);

const toTitleCase = (s: string): string =>
  s
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part;
      const bare = part.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
      if (KEEP_UPPER.has(bare)) return part.toUpperCase();
      return part.toLowerCase().replace(/[a-z]/, (c) => c.toUpperCase());
    })
    .join('');

const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="t-label text-xs pb-3 border-b border-hairline">{children}</h3>
);

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-ink/85"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-ink border border-hairline rounded-md p-6 sm:p-8 md:p-10 space-y-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 inline-flex items-center justify-center rounded-full border border-hairline text-graphite hover:text-bone hover:border-graphite transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="space-y-4 pr-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="t-numeral text-sm">{project.number}</span>
            <span className="text-graphite text-xs sm:text-sm font-medium normal-case">
              {toTitleCase(project.category)}
            </span>
          </div>

          <h2 id="modal-project-title" className="t-headline text-2xl sm:text-3xl md:text-4xl">
            {project.title}
          </h2>

          <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-graphite text-sm">
            <span>Role: <span className="text-bone">{project.role}</span></span>
            <span aria-hidden="true">·</span>
            <span>Context: <span className="text-bone">{project.companyOrContext}</span></span>
          </div>
        </div>

        {/* Outcome */}
        <div className="border-l-2 border-signal pl-5 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="t-label text-xs">{project.outcomeLabel}</span>
            {project.isProjected && (
              <span className="border border-hairline text-graphite text-[11px] rounded-full px-2">
                Self-initiated model
              </span>
            )}
          </div>
          <div className="t-subclaim text-xl sm:text-2xl">{project.outcomeMetric}</div>
          <p className="text-graphite text-sm">{project.outcomeSubtext}</p>
        </div>

        {/* Full Narrative */}
        <div className="space-y-4">
          <SectionHeading>Overview & Context</SectionHeading>
          <p className="t-body text-base text-bone/85">{project.fullNarrative}</p>
        </div>

        {/* Top Issues Found (if applicable) */}
        {project.topIssues && project.topIssues.length > 0 && (
          <div className="space-y-1">
            <SectionHeading>Core Bottlenecks Identified</SectionHeading>
            <ol>
              {project.topIssues.map((issue, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 py-3.5 border-b border-hairline"
                >
                  <span className="t-numeral text-sm shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="t-body text-base text-bone/85">{issue}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Key Actions */}
        <div className="space-y-1">
          <SectionHeading>Key Execution Steps</SectionHeading>
          <ol>
            {project.keyActions.map((action, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 py-3.5 border-b border-hairline"
              >
                <span className="t-numeral text-sm shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="t-body text-base text-bone/85">{action}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Methodology / Funnel Breakdown */}
        {project.methodology && (
          <div className="space-y-1">
            <SectionHeading>Methodology & Framework</SectionHeading>
            <ul>
              {project.methodology.map((m, idx) => (
                <li key={idx} className="py-3.5 border-b border-hairline">
                  <div className="text-bone font-semibold text-sm sm:text-base">{m.stage}</div>
                  <div className="text-graphite text-sm mt-1 leading-snug">{m.details}</div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-hairline text-graphite text-xs rounded-full px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer CTAs in Modal */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-hairline">
          <button
            onClick={onClose}
            className="text-graphite hover:text-bone text-sm font-medium transition-colors cursor-pointer"
          >
            Close breakdown
          </button>
          <a
            href={`mailto:${PORTFOLIO_DATA.email}?subject=Discussion%20re:%20${encodeURIComponent(project.title)}`}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium bg-bone text-ink hover:bg-bone/90 transition-colors"
          >
            <span>Discuss this work</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
};
