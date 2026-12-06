import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Search, Sparkles, Layers, Grid } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'cloud' | 'categories'>('cloud');

  const categories = ['All', ...PORTFOLIO_DATA.skillCategories.map((c) => c.title)];

  // Flattened all skills with category mapping
  const allSkills = PORTFOLIO_DATA.skillCategories.flatMap((category) =>
    category.skills.map((skill) => ({
      name: skill,
      category: category.title
    }))
  );

  // Filter skills based on search query and category
  const filteredSkills = allSkills.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-hairline bg-ink">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-hairline">
            <span className="t-label text-xs sm:text-sm">Capabilities</span>
            <span className="t-counter text-xs sm:text-sm">03 / 04</span>
          </div>
          <h2 className="t-headline text-3xl sm:text-4xl md:text-5xl mt-12 sm:mt-16">
            Skills & expertise.
          </h2>
          <p className="t-body text-graphite text-base sm:text-lg max-w-xl mt-6">
            Organizing content, making it easy to find, and putting it where the audience already is.
          </p>
        </div>

        {/* Controls: Search, Category Tabs & View Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">

          {/* Quick Search */}
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-graphite" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g., Content Pillars, SEO, GA4)..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-ink border border-hairline text-bone placeholder:text-graphite rounded-full focus:outline-none focus:border-graphite transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-graphite hover:text-bone transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-full text-xs font-medium self-end sm:self-auto">
            <button
              onClick={() => setViewMode('cloud')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                viewMode === 'cloud'
                  ? 'bg-bone text-ink border-bone font-semibold'
                  : 'border-hairline text-graphite hover:text-bone hover:border-graphite'
              }`}
            >
              <Sparkles size={13} />
              <span>Skill Cloud</span>
            </button>
            <button
              onClick={() => setViewMode('categories')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                viewMode === 'categories'
                  ? 'bg-bone text-ink border-bone font-semibold'
                  : 'border-hairline text-graphite hover:text-bone hover:border-graphite'
              }`}
            >
              <Layers size={13} />
              <span>By Category</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-bone text-ink border-bone'
                  : 'border-hairline text-graphite hover:text-bone hover:border-graphite'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View Mode 1: Skill Cloud */}
        {viewMode === 'cloud' && (
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 py-4">
            {filteredSkills.length === 0 ? (
              <div className="py-12 text-sm text-graphite">
                No matching skills found for "{searchQuery}".
              </div>
            ) : (
              filteredSkills.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="border border-hairline text-bone text-sm rounded-full px-3.5 py-1.5 hover:border-graphite transition-colors cursor-default"
                >
                  <span>
                    {item.name}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {/* View Mode 2: Category Groups */}
        {viewMode === 'categories' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {PORTFOLIO_DATA.skillCategories
              .filter((cat) => activeCategory === 'All' || cat.title === activeCategory)
              .map((category) => {
                const categoryFilteredSkills = category.skills.filter((s) =>
                  s.toLowerCase().includes(searchQuery.toLowerCase())
                );
                if (categoryFilteredSkills.length === 0) return null;

                return (
                  <div
                    key={category.title}
                    className="border-t border-hairline pt-6 space-y-4"
                  >
                    <div>
                      <h3 className="t-subclaim text-lg">
                        {category.title}
                      </h3>
                      <p className="text-graphite text-sm mt-1 leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {categoryFilteredSkills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-hairline text-bone text-sm rounded-full px-3.5 py-1.5 hover:border-graphite transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        )}

      </div>
    </section>
  );
};
