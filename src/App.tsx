/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { Starfield3D } from './components/Starfield3D';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090B] text-[#E5E7EB]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#E5E7EB] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#08090B]"
        >
          Skip to main content
        </a>

        {/* Subtle Three.js 3D Starfield & Ambient Precision Geometry */}
        <Starfield3D />

        {/* Fixed Rounded Navigation */}
        <Navbar />

        {/* Main Content */}
        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificatesSection />
          <EducationSection />
          <ContactSection />
        </main>

        {/* Quiet Editorial Footer & Back-to-Top */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
