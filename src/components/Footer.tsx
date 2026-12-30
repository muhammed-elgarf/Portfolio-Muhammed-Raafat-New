import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { ASSETS, NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 560);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative z-10 border-t border-white/8 bg-[#08090B] py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <a
                href="#hero"
                className="font-signature text-3xl leading-none text-[#E5E7EB] transition-colors hover:text-[#60A5FA]"
              >
                {PERSONAL_INFO.brand}
              </a>
              <p className="mt-2 text-xs text-[#858B98]">
                {PERSONAL_INFO.fullName} · {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-xs text-[#A1A1AA] transition-colors hover:text-[#E5E7EB]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={ASSETS.cvPdf}
                download={ASSETS.cvDownloadName}
                className="text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#E5E7EB]"
              >
                Download CV
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#858B98] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#E5E7EB]"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#E5E7EB]"
              >
                GitHub
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#E5E7EB]"
              >
                WhatsApp
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="transition-colors hover:text-[#E5E7EB]"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#15171A] text-[#E5E7EB] shadow-xl transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA] sm:right-7 sm:bottom-7"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
