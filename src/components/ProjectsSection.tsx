import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { Reveal, SectionHeader, TiltCard3D } from './MotionPrimitives';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'UI Automation',
  'Manual Testing',
  'API Testing',
  'Mobile QA',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative z-10 border-t border-white/8 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          title="Featured Projects"
          subtitle="Real-world UI automation frameworks, REST API validation suites, manual banking and e-commerce test coverage, and mobile wallet QA."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter projects by QA discipline"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#101113] p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#15171A] text-[#E5E7EB] ring-1 ring-white/15'
                      : 'text-[#A1A1AA] hover:text-[#E5E7EB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05} className="h-full">
              <TiltCard3D
                maxTilt={4}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#15171A] transition-colors duration-200 hover:border-white/20"
              >
                {/* Architectural QA Blueprint Header (Authentic CV specs — no fabricated screenshots) */}
                <div className="border-b border-white/8 bg-[#101113] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#60A5FA]">
                      {project.blueprint.architectureLabel}
                    </span>
                    <span className="truncate font-mono text-[11px] text-[#858B98]">
                      {project.repoSlug}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.blueprint.layers.map((layer) => (
                      <div
                        key={layer.label}
                        className="border-t border-white/8 pt-2.5"
                      >
                        <p className="text-[11px] text-[#858B98]">{layer.label}</p>
                        <p className="mt-0.5 text-xs font-medium text-[#E5E7EB]/90">
                          {layer.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#858B98]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.blueprint.scopeLine}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#E5E7EB]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.summary}
                    </p>

                    {/* Clean unboxed technology list */}
                    <p className="mt-5 border-t border-white/8 pt-4 font-mono text-xs leading-relaxed text-[#858B98]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#08090B] transition-colors hover:bg-white whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[42px] items-center px-3 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#E5E7EB] whitespace-nowrap shrink-0"
                    >
                      View Test Scope
                    </button>
                  </div>
                </div>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Scope Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/12 bg-[#15171A] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
                <div>
                  <p className="text-xs font-medium text-[#60A5FA]">
                    {selectedProject.category} · {selectedProject.blueprint.architectureLabel}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 text-xl font-bold text-[#E5E7EB]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#E5E7EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-6 p-6">
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {selectedProject.summary}
                </p>

                <div>
                  <h4 className="text-xs font-semibold text-[#E5E7EB]">Key QA Deliverables</h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-xs text-[#858B98]">Tools & Technologies</p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#E5E7EB]/85">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <span className="font-mono text-xs text-[#858B98]">
                    {selectedProject.repoSlug}
                  </span>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#E5E7EB] px-5 py-2 text-xs font-semibold text-[#08090B] transition-colors hover:bg-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Open on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
