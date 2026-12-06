import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowDown, Mail, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onOpenContact?: () => void;
}

const STATS = [
  { value: '2+ Years', label: 'Streaming & E-com' },
  { value: 'Prime Video', label: 'Campaign Ops · IN & LATCANZ' },
  { value: '340+', label: 'SKUs Standardized' }
];

export const Hero: React.FC<HeroProps> = () => {
  return (
    <section id="about" className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-baseline justify-between pb-5 border-b border-hairline">
          <span className="t-label text-xs sm:text-sm">Content strategist</span>
          <span className="t-counter text-xs sm:text-sm">01 / 04</span>
        </div>

        <h1 className="t-headline mt-12 sm:mt-16 max-w-5xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          {PORTFOLIO_DATA.headline.prefix} {PORTFOLIO_DATA.headline.main}
        </h1>

        <p className="t-aside mt-8 sm:mt-12 text-xl sm:text-2xl md:text-3xl">
          {PORTFOLIO_DATA.headline.aside}
        </p>

        <p className="t-body text-bone/85 text-base sm:text-lg max-w-2xl mt-8">
          {PORTFOLIO_DATA.oneLineDescription}
        </p>

        <div className="flex flex-wrap items-center gap-4 mt-8">
          <a
            href={`mailto:${PORTFOLIO_DATA.email}?subject=Content%20Strategy%20Inquiry%20%E2%80%94%20Mohammed%20Junaid`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm sm:text-base bg-bone text-ink hover:bg-bone/90 transition-colors"
          >
            <span>Get in touch</span>
            <Mail size={16} />
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm sm:text-base border border-hairline text-bone hover:border-graphite transition-colors"
          >
            View projects
          </a>

          <a
            href={PORTFOLIO_DATA.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2 py-3.5 font-medium text-sm text-graphite hover:text-bone transition-colors"
            aria-label="LinkedIn profile"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="flex items-center gap-2 mt-8 text-graphite text-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-signal" />
          <span>{PORTFOLIO_DATA.statusText}</span>
        </div>

        <div className="mt-16 sm:mt-24 pt-8 border-t border-hairline grid grid-cols-3 gap-4 sm:gap-8">
          {STATS.map((stat) => (
            <div key={stat.value}>
              <div className="font-display font-bold text-2xl sm:text-3xl text-signal tabular-nums">
                {stat.value}
              </div>
              <div className="mt-2 text-graphite text-xs sm:text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-12 sm:mt-16">
          <a
            href="#projects"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-signal text-ink inline-flex items-center justify-center"
            aria-label="Scroll to projects"
          >
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};
