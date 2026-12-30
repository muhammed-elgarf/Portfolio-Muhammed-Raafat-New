import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-white/8 bg-[#101113]/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          title="Professional Experience"
          subtitle="Hands-on software testing, test automation training, freelance QA engagements, and prior operational risk engineering."
        />

        <div ref={timelineRef} className="relative pl-7 sm:pl-10">
          {/* Background timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10 sm:left-[11px]"
          />

          {/* Scroll-driven active progress rail */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute top-2 bottom-2 left-[7px] w-px bg-[#60A5FA]/70 sm:left-[11px]"
            />
          )}

          <ol className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <li key={item.id} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#60A5FA]/60 bg-[#08090B] sm:-left-[34px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
                </span>

                <Reveal delay={idx * 0.05}>
                  <article className="rounded-2xl border border-white/10 bg-[#15171A] p-6 transition-colors duration-200 hover:border-white/20 sm:p-7">
                    <div className="flex flex-col justify-between gap-2 border-b border-white/8 pb-5 md:flex-row md:items-baseline">
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-[#E5E7EB] sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm text-[#A1A1AA]">
                          <span className="font-medium text-[#E5E7EB]/90">{item.company}</span>
                          <span aria-hidden="true" className="mx-2 text-white/25">
                            ·
                          </span>
                          <span>{item.location}</span>
                          <span aria-hidden="true" className="mx-2 text-white/25">
                            ·
                          </span>
                          <span className="text-[#858B98]">{item.domain}</span>
                        </p>
                      </div>

                      <p className="font-mono text-xs text-[#60A5FA] tabular-nums whitespace-nowrap shrink-0">
                        {item.period}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {item.responsibilities.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
