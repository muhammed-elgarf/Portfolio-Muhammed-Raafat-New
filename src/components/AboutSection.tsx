import { Reveal, SectionHeader } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 border-t border-white/8 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader index="01" title="About Me" />

        <Reveal className="max-w-[920px]">
          <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            Who Is Muhammed Raafat?
          </h3>

          <div className="mt-9 space-y-7 text-[17px] leading-[1.82] text-[#A1A1AA] sm:text-[18px] sm:leading-[1.84]">
            <p className="text-[#E5E7EB]">
              I&apos;m Muhammed Raafat El-Garf, a Computer Science graduate with a Bachelor&apos;s
              degree in Computers and Information, Class of 2024.
            </p>

            <p>
              I have developed a professional background that combines technology, creativity, and
              digital innovation, with practical experience across three main fields:{' '}
              <strong className="font-semibold text-white">Software Testing</strong>,{' '}
              <strong className="font-semibold text-white">Digital Marketing</strong>, and{' '}
              <strong className="font-semibold text-white">Artificial Intelligence</strong>.
            </p>

            <p>
              My journey in <strong className="font-semibold text-white">Software Testing</strong>{' '}
              includes hands-on training and real-world projects involving software quality
              assurance, test automation, API testing, and application validation. I have worked on
              practical projects and developed automation frameworks using Java and Selenium
              WebDriver.
            </p>

            <p>
              Alongside my technical background, I have experience in{' '}
              <strong className="font-semibold text-white">Digital Marketing</strong>, working with
              digital platforms, marketing strategies, content development, and audience engagement
              to strengthen digital presence and achieve marketing objectives.
            </p>

            <p>
              I also work with{' '}
              <strong className="font-semibold text-white">Artificial Intelligence</strong>{' '}
              technologies, exploring AI-powered applications, generative AI, and prompt engineering
              to improve workflows, productivity, and digital solutions.
            </p>

            <p>
              I continuously work on developing my knowledge, combining technical expertise with
              marketing creativity and modern AI technologies.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
