import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { ASSETS, NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

useEffect(() => {
  const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];

  const handleActiveSection = () => {
    const scrollPosition = window.scrollY + window.innerHeight * 0.35;

    let currentSection = 'hero';

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        const sectionTop = section.offsetTop;

        if (scrollPosition >= sectionTop) {
          currentSection = id;
        }
      }
    });

    setActiveSection(currentSection);
  };

  handleActiveSection();

  window.addEventListener('scroll', handleActiveSection, {
    passive: true,
  });

  return () => {
    window.removeEventListener('scroll', handleActiveSection);
  };
}, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 rounded-full border px-5 transition-colors duration-200 sm:px-6 ${
          isScrolled
            ? 'border-white/12 bg-[#101113]/95 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'border-white/10 bg-[#101113]/88'
        }`}
      >
        {/* Zone 1: Signature Wordmark */}
        <a
          href="#hero"
          onClick={handleNavClick}
          className="font-signature text-2xl leading-none tracking-wide text-[#E5E7EB] transition-colors hover:text-[#60A5FA] whitespace-nowrap shrink-0 sm:text-[27px]"
          aria-label="ENG. Raafat — Back to top"
        >
          {PERSONAL_INFO.brand}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#E5E7EB]' : 'text-[#A1A1AA] hover:text-[#E5E7EB]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#60A5FA]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={ASSETS.cvPdf}
            download={ASSETS.cvDownloadName}
            className="inline-flex items-center gap-2 rounded-full bg-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#08090B] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#E5E7EB] transition-colors hover:border-white/25 hover:bg-white/5 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#101113] p-4 shadow-2xl lg:hidden"
          >
            <ul className="divide-y divide-white/8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleNavClick}
                      className={`flex min-h-[44px] items-center justify-between px-2 py-2.5 text-sm font-medium transition-colors ${
                        isActive ? 'text-[#60A5FA]' : 'text-[#E5E7EB] hover:text-[#60A5FA]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-[#858B98]">
                        {isActive ? 'Current' : ''}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
