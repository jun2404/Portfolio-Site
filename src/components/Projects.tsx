import React, { useState } from 'react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { ArrowRight } from 'lucide-react';

const KEEP_UPPER = new Set(['SEO', 'AI', 'GTM', 'D2C', 'SKU', 'IN', 'LATCANZ']);

const toTitleCase = (s: string): string =>
  s
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part;
      const bare = part.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
      if (KEEP_UPPER.has(bare)) return part.toUpperCase();
      const lower = part.toLowerCase();
      return lower.replace(/[a-z]/, (c) => c.toUpperCase());
    })
    .join('');

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filterTabs = ['All', 'Content Taxonomy', 'Discoverability', 'Social Content', 'Case Study'];

  const filteredProjects = PORTFOLIO_DATA.projects.filter((p) => {
    if (selectedFilter === 'All') return true;
    return p.categoryTag === selectedFilter;
  });

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-ink">
      <div className="max-w-7xl mx-auto">
        {/* Header bar */}
        <div className="flex items-center justify-between pb-5 border-b border-hairline">
          <span className="t-label text-xs sm:text-sm">Proof of work</span>
          <span className="t-counter text-xs sm:text-sm">02 / 04</span>
        </div>

        {/* Headline */}
        <h2 className="t-headline text-3xl sm:text-4xl md:text-5xl mt-12 sm:mt-16">
          Selected projects.
        </h2>
        <p className="t-body text-graphite text-base sm:text-lg max-w-xl mt-6">
          How I organize content so audiences can find it — across a streaming catalog, an online store and social channels.
        </p>

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-10 sm:mt-12">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedFilter(tab)}
              className={`px-4 py-2 rounded-full border font-sans font-medium text-sm transition-colors cursor-pointer whitespace-nowrap ${
                selectedFilter === tab
                  ? 'bg-bone text-ink border-bone'
                  : 'border-hairline text-graphite hover:text-bone hover:border-graphite'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-10">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group flex flex-col justify-between bg-ink border border-hairline rounded-md p-6 sm:p-8 hover:border-graphite transition-colors cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="t-numeral text-sm">{project.number}</span>
                  <span className="text-graphite text-xs sm:text-sm font-medium normal-case">
                    {toTitleCase(project.category)}
                  </span>
                </div>

                <h3 className="t-subclaim text-lg sm:text-xl">{project.title}</h3>

                <p className="t-body text-sm sm:text-base text-bone/75 line-clamp-4">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 space-y-5">
                {/* Outcome */}
                <div className="border-t border-hairline pt-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="t-label text-[11px]">{project.outcomeLabel}</span>
                    {project.isProjected && (
                      <span className="border border-hairline text-graphite text-[11px] rounded-full px-2">
                        Projected
                      </span>
                    )}
                  </div>
                  <div className="font-sans font-semibold text-bone text-base">
                    {project.outcomeMetric}
                  </div>
                  <div className="text-graphite text-xs sm:text-sm mt-0.5 line-clamp-1">
                    {project.outcomeSubtext}
                  </div>
                </div>

                {/* Tags & details */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5 max-w-[60%]">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="border border-hairline text-graphite text-xs rounded-full px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 2 && (
                      <span className="border border-hairline text-graphite text-xs rounded-full px-2.5 py-1">
                        +{project.tags.length - 2}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-2 text-bone text-sm font-medium">
                    <span>Details</span>
                    <span className="w-8 h-8 rounded-full bg-signal text-ink inline-flex items-center justify-center">
                      <ArrowRight size={14} />
                    </span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Deep-dive project modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
