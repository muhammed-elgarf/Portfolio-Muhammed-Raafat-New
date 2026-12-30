import { ArrowUpRight } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function EducationSection() {
  return (
    <section id="education" className="relative z-10 border-t border-white/8 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          title="Education"
          subtitle="Academic foundation in Computer Science and applied mobile software engineering."
        />

        <Reveal>
          <article className="rounded-2xl border border-white/10 bg-[#15171A] p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-baseline">
              <div>
                <p className="text-xs font-medium text-[#60A5FA]">
                  Department of {EDUCATION.department}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#E5E7EB]">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">{EDUCATION.location}</p>
              </div>

              <div className="font-mono text-sm text-[#E5E7EB] tabular-nums">
                Class of {EDUCATION.graduationYear}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#858B98]">Department</p>
                <p className="mt-1.5 text-base font-semibold text-[#E5E7EB]">
                  {EDUCATION.department}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#858B98]">Overall Grade</p>
                <p className="mt-1.5 text-base font-semibold text-[#E5E7EB]">
                  {EDUCATION.overallGrade}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#858B98]">Graduation Project Grade</p>
                <p className="mt-1.5 text-base font-semibold text-[#60A5FA]">
                  {EDUCATION.projectGrade}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs text-[#858B98]">Graduation Project</p>
                <p className="mt-1 text-base font-semibold text-[#E5E7EB]">
                  {EDUCATION.graduationProject}
                </p>
              </div>

              <a
                href={EDUCATION.projectGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#101113] px-5 py-2 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#60A5FA]/50 hover:text-white whitespace-nowrap shrink-0"
              >
                <span>View Graduation Project Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              </a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
