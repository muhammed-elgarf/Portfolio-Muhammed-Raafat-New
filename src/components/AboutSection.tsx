import { Cpu, ListChecks, TrendingUp } from 'lucide-react';
import { Reveal, SectionHeader } from './MotionPrimitives';

const pillars = [
  {
    title: 'Software Testing',
    description:
      'Software Quality Assurance, Test Automation, API Testing, Java & Selenium WebDriver.',
    icon: ListChecks,
  },
  {
    title: 'Digital Marketing',
    description:
      'Digital Strategy, Content Development, Campaign Management, and Audience Engagement.',
    icon: TrendingUp,
  },
  {
    title: 'Artificial Intelligence',
    description:
      'Generative AI, Prompt Engineering, AI-Powered Tools, and Workflow Optimization.',
    icon: Cpu,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 flex min-h-screen items-center border-t border-white/8 py-14 sm:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader index="01" title="About Me" />

        <Reveal>
          <h3 className="max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.15]">
            Building at the Intersection of Technology, Creativity &amp; AI
          </h3>
          <p className="mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-[#A1A1AA] sm:text-[15.5px]">
            Combining technical expertise, strategic thinking, and innovation to create meaningful
            digital experiences.
          </p>

          <div className="mt-7 grid gap-4 lg:grid-cols-12">
            {/* Left Main Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#0e1015]/90 p-5 sm:p-6 lg:col-span-6">
              <div>
                <h4 className="text-lg font-bold text-white">
                  Background &amp; Professional Vision
                </h4>
                <div className="mt-3 space-y-3 text-[14px] leading-[1.68] text-[#A1A1AA] sm:text-[14.5px]">
                  <p>
                    I&apos;m{' '}
                    <strong className="font-semibold text-white">Muhammed Raafat El-Garf</strong>, a
                    Computer Science graduate (Class of 2024) with a multidisciplinary background in
                    Software Testing, Digital Marketing, and Artificial Intelligence.
                  </p>
                  <p>
                    My experience combines technical problem-solving, quality assurance, and digital
                    strategy. I work on improving software quality, developing digital marketing
                    initiatives, and exploring AI-powered technologies to create more efficient and
                    impactful solutions.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5 sm:p-4">
                  <div className="text-xl font-bold tracking-tight text-white">2024</div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[#A1A1AA] sm:text-[13px]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b82f6]" />
                    Computer Science Graduate
                  </div>
                </div>

                <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5 sm:p-4">
                  <div className="text-xl font-bold tracking-tight text-white">3 Fields</div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[#A1A1AA] sm:text-[13px]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b82f6]" />
                    Professional Focus
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#71717A]">
                    Technology · Marketing · AI
                  </p>
                </div>
              </div>
            </div>

            {/* Right 3 Pillars Stack */}
            <div className="flex flex-col gap-3 lg:col-span-6">
              {pillars.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="group flex flex-1 items-start gap-4 rounded-2xl border border-white/8 bg-[#0e1015]/90 p-4 transition-colors duration-200 hover:border-[#3b82f6]/40 sm:items-center sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-[#3b82f6] transition-colors duration-200 group-hover:border-[#3b82f6]/30 group-hover:bg-[#3b82f6]/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[15.5px] font-semibold text-white sm:text-base">{title}</h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA] sm:text-[13.5px]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}