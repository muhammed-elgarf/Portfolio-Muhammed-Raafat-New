import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative z-10 border-t border-white/8 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          title="Technical Skills"
          subtitle="Core professional capabilities spanning Software Testing, Digital Marketing, and Artificial Intelligence (AI)."
        />

        {/* Interactive Category Filter Control */}
        <Reveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter technical skill categories"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#101113] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#15171A] text-[#E5E7EB] ring-1 ring-white/15'
                  : 'text-[#A1A1AA] hover:text-[#E5E7EB]'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#15171A] text-[#E5E7EB] ring-1 ring-white/15'
                      : 'text-[#A1A1AA] hover:text-[#E5E7EB]'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Skill Category Cards */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.article
              key={category.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#15171A] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-white/20"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/8 pb-4">
                  <h3 className="text-lg font-semibold text-[#E5E7EB]">{category.title}</h3>
                  <span className="font-mono text-xs text-[#858B98] tabular-nums">
                    {category.skills.length} skills
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                  {category.subtitle}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-y-2.5 sm:grid-cols-2 sm:gap-x-4">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 text-sm text-[#E5E7EB]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
