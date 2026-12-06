import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-hairline text-graphite text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
          <span className="font-display font-extrabold text-lg text-bone">
            {PORTFOLIO_DATA.shortName}
          </span>
          <span>© 2026 Mohammed Junaid. All rights reserved.</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-medium">
          <a href="#about" className="hover:text-bone transition-colors">About</a>
          <a href="#projects" className="hover:text-bone transition-colors">Projects</a>
          <a href="#skills" className="hover:text-bone transition-colors">Skills</a>
          <a href="#contact" className="hover:text-bone transition-colors">Contact</a>
          <a
            href={PORTFOLIO_DATA.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-bone transition-colors"
          >
            LinkedIn
          </a>
          <button
            onClick={scrollToTop}
            className="p-2 text-graphite hover:text-bone transition-colors cursor-pointer"
            aria-label="Scroll to top of page"
            title="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};
