import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Expertise', href: '#skills' },
    { label: 'Contact', href: '#contact' }
  ];

  const mailto = `mailto:${PORTFOLIO_DATA.email}?subject=Content%20Strategy%20Inquiry%20%E2%80%94%20Mohammed%20Junaid`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink border-b border-hairline">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        <a href="#about" className="font-display font-extrabold text-xl text-bone">
          {PORTFOLIO_DATA.shortName}
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-graphite">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-bone transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={mailto}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-medium bg-bone text-ink hover:bg-bone/90 transition-colors whitespace-nowrap"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-bone cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-ink border-t border-hairline px-4 sm:px-6">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 border-b border-hairline text-base font-medium text-graphite hover:text-bone transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="py-5 flex flex-col gap-3">
              <a
                href={mailto}
                className="w-full text-center py-3 rounded-full text-sm font-medium bg-bone text-ink hover:bg-bone/90 transition-colors"
              >
                Get in touch
              </a>
              <a
                href={PORTFOLIO_DATA.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full text-sm font-medium text-bone border border-hairline hover:border-graphite transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
