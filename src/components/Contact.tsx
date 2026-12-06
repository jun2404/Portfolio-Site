import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Copy, Check, Send, Linkedin } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [subjectOption, setSubjectOption] = useState('Content Strategy');
  const [customNote, setCustomNote] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getDirectEmailLink = () => {
    const encodedSubject = encodeURIComponent(`${subjectOption} — Mohammed Junaid`);
    const encodedBody = encodeURIComponent(
      customNote.trim()
        ? `${customNote}\n\nSent from portfolio website.`
        : `Hi Junaid,\n\nI came across your portfolio and would love to discuss a content strategy opportunity.\n\nBest regards,`
    );
    return `mailto:${PORTFOLIO_DATA.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-hairline bg-ink">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-hairline">
            <span className="t-label text-xs sm:text-sm">Let's connect</span>
            <span className="t-counter text-xs sm:text-sm">04 / 04</span>
          </div>
          <h2 className="t-headline text-3xl sm:text-4xl md:text-5xl mt-12 sm:mt-16">
            Have a project in mind? Let's chat.
          </h2>
          <p className="t-body text-graphite text-base sm:text-lg max-w-xl mt-6">
            No endless agency discovery decks or robotic automated pitches. Just honest, practical content strategy explained like talking to a smart friend.
          </p>
        </div>

        {/* Contact Panel */}
        <div className="max-w-4xl p-6 sm:p-10 rounded-md bg-ink border border-hairline space-y-8">

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-hairline">

            {/* Contact Section */}
            <div className="space-y-1">
              <span className="block text-graphite text-sm font-medium normal-case">
                Contact
              </span>
              <p className="text-graphite text-sm">
                Typically replies within 24 hours
              </p>
            </div>

            {/* Action Buttons: Get in Touch & LinkedIn Button */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Primary: Get in touch, directing to the contact email */}
              <a
                href={getDirectEmailLink()}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium bg-bone text-ink hover:bg-bone/90 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Get in touch</span>
                <Send size={15} />
              </a>

              {/* Secondary: LinkedIn */}
              <a
                href={PORTFOLIO_DATA.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium border border-hairline text-bone hover:border-graphite active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <Linkedin size={16} />
                <span>Connect on LinkedIn</span>
              </a>

              {/* Copy Email Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-3.5 rounded-full text-graphite hover:text-bone transition-colors cursor-pointer"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copied ? <Check size={16} className="text-bone" /> : <Copy size={16} />}
              </button>
            </div>

          </div>

          {/* Quick Note Composer for instant reach-out */}
          <div className="space-y-4 pt-2">
            <div className="text-graphite text-sm font-medium normal-case">
              Customize your inquiry (optional):
            </div>

            <div className="flex flex-wrap gap-2">
              {['Content Strategy', 'Content Pillars & Taxonomy', 'SEO & Discoverability', 'Full-time / Advisory'].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSubjectOption(topic)}
                  className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                    subjectOption === topic
                      ? 'bg-bone text-ink border-bone'
                      : 'border-hairline text-graphite hover:text-bone hover:border-graphite'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="relative">
              <textarea
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Briefly describe what you're working on (optional)..."
                className="w-full p-4 text-xs sm:text-sm rounded-md bg-ink border border-hairline text-bone placeholder:text-graphite focus:outline-none focus:border-graphite transition-colors resize-none"
              />
            </div>

            <div className="flex items-center justify-between text-graphite text-xs sm:text-sm">
              <span>Clicking "Get in touch" will launch your mail client with this subject and body.</span>
              {copied && <span className="text-bone font-medium">Copied {PORTFOLIO_DATA.email} to clipboard!</span>}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
