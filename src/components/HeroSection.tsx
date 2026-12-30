import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { ASSETS, PERSONAL_INFO } from '../data/portfolioData';
import { TiltCard3D } from './MotionPrimitives';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: PERSONAL_INFO.socials.linkedin,
    icon: Linkedin,
  },
  {
    name: 'GitHub',
    href: PERSONAL_INFO.socials.github,
    icon: Github,
  },
  {
    name: 'WhatsApp',
    href: PERSONAL_INFO.socials.whatsapp,
    icon: MessageCircle,
  },
  {
    name: 'Instagram',
    href: PERSONAL_INFO.socials.instagram,
    icon: Instagram,
  },
  {
    name: 'Facebook',
    href: PERSONAL_INFO.socials.facebook,
    icon: FacebookIcon,
  },
  {
    name: 'Email',
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
  },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen items-center pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-extrabold tracking-tight text-[#E5E7EB] sm:text-5xl lg:text-[54px] lg:leading-[1.08]"
            >
              Hello, I&apos;m {PERSONAL_INFO.displayName}.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-semibold tracking-tight text-[#E5E7EB]/90 sm:text-2xl"
            >
              <span>Software Testing</span>
              <span aria-hidden="true" className="font-normal text-white/25">
                |
              </span>
              <span>Digital Marketing</span>
              <span aria-hidden="true" className="font-normal text-white/25">
                |
              </span>
              <span>AI</span>
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 max-w-2xl text-lg font-medium leading-snug text-[#60A5FA] sm:text-xl"
            >
              Technology, Creativity &amp; Intelligent Solutions.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base"
            >
              Computer Science graduate with practical experience in Software Testing and real-world
              testing projects, alongside experience in Digital Marketing and working with
              Artificial Intelligence technologies. Combining technical knowledge, marketing
              creativity, and AI-driven innovation to create effective digital solutions.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E5E7EB] px-6 py-2.5 text-sm font-semibold text-[#08090B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white whitespace-nowrap shrink-0"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={ASSETS.cvPdf}
                download={ASSETS.cvDownloadName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-[#15171A] px-5 py-2.5 text-sm font-medium text-[#E5E7EB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA]/50 hover:text-white whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Download My CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center px-3 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#E5E7EB] whitespace-nowrap shrink-0"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex items-center gap-2 border-t border-white/10 pt-6"
            >
              <span className="mr-2 text-xs text-[#858B98]">Connect</span>
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.name}
                    title={social.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#101113] text-[#A1A1AA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA]/50 hover:text-[#E5E7EB]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Corporate Studio Portrait Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="w-full max-w-[320px] sm:max-w-[355px] lg:max-w-[375px]">
              <TiltCard3D
                maxTilt={3.5}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#17191D]"
              >
                <div className="relative aspect-[788/1135] w-full overflow-hidden">
                  <img
                    src={ASSETS.heroPortrait}
                    alt="Muhammed Raafat El-Garf — Software Test Engineer"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              </TiltCard3D>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Credentials Strip Below Hero Split */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
        >
          <div>
            <p className="text-2xl font-bold text-[#E5E7EB] tabular-nums">6</p>
            <p className="mt-1 text-xs text-[#858B98]">End-to-End QA & Automation Projects</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#E5E7EB] tabular-nums">26</p>
            <p className="mt-1 text-xs text-[#858B98]">Automated E2E Scenarios in POM</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#E5E7EB] tabular-nums">13</p>
            <p className="mt-1 text-xs text-[#858B98]">Verified Certificates & Diploma</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#E5E7EB] tabular-nums">B.Sc.</p>
            <p className="mt-1 text-xs text-[#858B98]">Computer Science · Class of 2024</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
