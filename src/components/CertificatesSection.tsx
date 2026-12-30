import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  ADDITIONAL_TRAINING,
  CERTIFICATES,
  type CertificateCategory,
} from '../data/portfolioData';
import { Reveal, SectionHeader, TiltCard3D } from './MotionPrimitives';

const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'QA & Automation',
  'SQL & Web',
  'AI & Prompting',
];

export function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const visibleCertificates =
    activeCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === activeCategory);

  const activeCertificate =
    lightboxIndex !== null ? visibleCertificates[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCertificates.length
        );
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCertificates.length) % visibleCertificates.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleCertificates.length]);

  const openLightbox = (index: number) => {
    setZoomed(false);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setZoomed(false);
    setLightboxIndex(null);
  };

  return (
    <section
      id="certificates"
      className="relative z-10 border-t border-white/8 bg-[#101113]/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          title="Certificates & Training"
          subtitle="Verified original certificates across software testing, Selenium automation, Postman API testing, SQL databases, and generative AI."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#08090B] p-1.5"
          >
            {CERTIFICATE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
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

          <p className="font-mono text-xs text-[#858B98] tabular-nums">
            Showing {visibleCertificates.length} of {CERTIFICATES.length} verified certificates ·
            Click any certificate to zoom
          </p>
        </Reveal>

        {/* Responsive Uniform Gallery */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCertificates.map((cert, idx) => (
            <Reveal key={cert.id} delay={(idx % 3) * 0.05} className="h-full">
              <TiltCard3D maxTilt={4} className="group h-full">
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#15171A] text-left transition-colors duration-200 hover:border-white/25 focus-visible:outline-2"
                >
                  {/* Uniform 4:3 dark mat container preserving original certificate proportions */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/8 bg-[#0D0F12] p-3">
                    <img
                      src={cert.image}
                      alt={`${cert.title} — ${cert.issuer}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-lg object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#08090B]/90 text-[#E5E7EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[#60A5FA]">{cert.category}</p>
                      <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#E5E7EB]">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#A1A1AA]">{cert.issuer}</p>
                    </div>

                    <p className="mt-4 border-t border-white/8 pt-3 text-xs text-[#858B98]">
                      {cert.date}
                    </p>
                  </div>
                </button>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>

        {/* Additional Training & Diploma Summary from CV */}
        <Reveal className="mt-14 border-t border-white/10 pt-10">
          <h3 className="text-lg font-semibold text-[#E5E7EB]">
            Formal Programs & Additional Coursework
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ADDITIONAL_TRAINING.map((item) => (
              <div
                key={item.program}
                className="rounded-2xl border border-white/10 bg-[#15171A] p-5"
              >
                <p className="text-sm font-semibold text-[#E5E7EB]">{item.program}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Click-to-Zoom Lightbox */}
      <AnimatePresence>
        {activeCertificate && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeCertificate.title}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-4 flex w-full max-w-5xl items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#E5E7EB] sm:text-base">
                  {activeCertificate.title}
                </p>
                <p className="truncate text-xs text-[#A1A1AA]">
                  {activeCertificate.issuer} · {activeCertificate.date}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden font-mono text-xs text-[#858B98] tabular-nums sm:inline">
                  {lightboxIndex + 1} / {visibleCertificates.length}
                </span>

                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#15171A] text-[#E5E7EB] transition-colors hover:border-white/30"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close certificate lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#15171A] text-[#E5E7EB] transition-colors hover:border-white/30"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[76vh] w-full max-w-5xl items-center justify-center overflow-auto rounded-2xl border border-white/10 bg-[#101113] p-4"
            >
              <img
                src={activeCertificate.image}
                alt={activeCertificate.title}
                referrerPolicy="no-referrer"
                onClick={() => setZoomed((z) => !z)}
                className={`cursor-zoom-in rounded-lg transition-transform duration-300 ease-out ${
                  zoomed
                    ? 'max-h-none w-auto scale-125 cursor-zoom-out sm:scale-150'
                    : 'max-h-[68vh] w-auto object-contain'
                }`}
              />
            </div>

            {/* Bottom Caption + Prev/Next */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex w-full max-w-5xl items-center justify-between gap-4"
            >
              <p className="text-xs text-[#A1A1AA]">{activeCertificate.credentialNote}</p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleCertificates.length) %
                        visibleCertificates.length
                    );
                  }}
                  aria-label="Previous certificate"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#15171A] text-[#E5E7EB] transition-colors hover:border-white/30"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setLightboxIndex((lightboxIndex + 1) % visibleCertificates.length);
                  }}
                  aria-label="Next certificate"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#15171A] text-[#E5E7EB] transition-colors hover:border-white/30"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
