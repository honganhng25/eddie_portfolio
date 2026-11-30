/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  HERO_ASSETS,
  NAV_LINKS,
  SOCIAL_LINKS,
  FOOTER_LEFT_LINES,
  FOOTER_RIGHT_LINES,
  ANIMATION_DELAYS,
  ProjectItem,
  getDesktopNavDelay,
  getDesktopSocialDelay,
  getDrawerNavDelay,
  getDrawerSocialDelay,
} from './utils/portfolioLogic';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { ContactModal, ProjectModal } from './components/PortfolioModals';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactProject, setContactProject] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleOpenContact = (projectName = '') => {
    setContactProject(projectName);
    setContactOpen(true);
  };

  return (
    <main
      className="relative min-h-screen w-full bg-[#050814] text-[#D7E2EA]"
      style={{ overflowX: 'clip', fontFamily: "'Kanit', sans-serif" }}
    >
      {/* Global Fixed Background Video + Dark Vignette & Top/Bottom Shade Overlays for all dark sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-[#050814]"
      >
        <video
          src={HERO_ASSETS.bgVideo}
          autoPlay
          loop
          muted
          playsInline
          className="anim-fade-in h-full w-full object-cover"
        />

        {/* Static Vignette Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(5, 8, 20, 0) 0%, rgba(5, 8, 20, 0.45) 55%, rgba(5, 8, 20, 0.88) 100%)',
          }}
        />

        {/* Static Top & Bottom Shade Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 8, 20, 0.75) 0%, rgba(5, 8, 20, 0.15) 30%, rgba(5, 8, 20, 0.15) 60%, rgba(5, 8, 20, 0.85) 100%)',
          }}
        />
      </div>

      {/* Existing Hero / Landing Section */}
      <section
        className="relative z-10 h-[100dvh] w-full overflow-x-clip overflow-y-visible bg-transparent font-hn text-cream select-none"
        style={{ overflowX: 'clip', overflowY: 'visible' }}
      >

        {/* Layer 2 (z-10): Scrolling marquee name */}
        <div
          className="anim-fade-up absolute inset-x-0 top-[16vh] sm:top-[14vh] z-10 overflow-x-clip overflow-y-visible"
          style={{
            animationDelay: `${ANIMATION_DELAYS.marquee}ms`,
            overflowX: 'clip',
            overflowY: 'visible',
          }}
        >
          <div
            className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] sm:text-[26vh] leading-none text-cream pb-[0.25em] -mb-[0.25em]"
            style={{ paddingBottom: '0.25em', marginBottom: '-0.25em' }}
          >
            <span className="pr-[6vw] pb-[0.25em] -mb-[0.25em]">
              Eddie &mdash; Product &amp; UI Designer&nbsp;
            </span>
            <span className="pr-[6vw] pb-[0.25em] -mb-[0.25em]">
              Eddie &mdash; Product &amp; UI Designer&nbsp;
            </span>
          </div>
        </div>

        {/* Layer 3 (z-10): Horizontal cream rule above footer */}
        <div
          className="anim-line absolute inset-x-6 sm:inset-x-10 bottom-[5.5rem] sm:bottom-28 z-10 h-0.5 bg-cream"
          style={{ animationDelay: `${ANIMATION_DELAYS.creamRule}ms` }}
        />

        {/* Layer 4 (z-20): Front portrait cutout over marquee */}
        <img
          src={HERO_ASSETS.frontPortrait}
          alt="Portrait"
          referrerPolicy="no-referrer"
          className="anim-rise-in pointer-events-none absolute inset-0 z-20 h-full w-full object-cover"
          style={{ animationDelay: `${ANIMATION_DELAYS.portrait}ms` }}
        />

        {/* Layer 5 (z-30): Header chrome */}
        <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
          <a
            href="#"
            className="anim-fade-up font-hn text-lg tracking-wide text-cream"
            style={{ animationDelay: `${ANIMATION_DELAYS.brand}ms` }}
          >
            Eddie
          </a>

          {/* Desktop Right Cluster */}
          <div className="hidden sm:flex items-start gap-16 lg:gap-24">
            <span
              className="anim-fade-up font-hn text-sm text-cream"
              style={{
                animationDelay: `${ANIMATION_DELAYS.yearAndHamburger}ms`,
              }}
            >
              2026
            </span>

            <nav
              aria-label="Site Index"
              className="flex flex-col gap-0.5 font-hn text-sm"
            >
              {NAV_LINKS.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="anim-fade-up text-cream transition-opacity duration-300 hover:opacity-60"
                  style={{ animationDelay: getDesktopNavDelay(i) }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div
              aria-label="Tools"
              className="flex flex-col gap-0.5 font-hn text-sm"
            >
              {SOCIAL_LINKS.map((item, i) => (
                <span
                  key={item}
                  className="anim-fade-up text-cream cursor-default"
                  style={{ animationDelay: getDesktopSocialDelay(i) }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Mobile Hamburger (z-50, sm:hidden) */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="anim-fade-up relative z-50 flex h-10 w-10 items-center justify-center sm:hidden cursor-pointer"
            style={{ animationDelay: `${ANIMATION_DELAYS.yearAndHamburger}ms` }}
          >
            <span className="relative flex h-4 w-6 flex-col justify-between">
              <span
                className={`block h-[1.5px] w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${
                  menuOpen ? 'translate-y-[7.25px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1.5px] w-full bg-cream transition-opacity duration-300 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[1.5px] w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${
                  menuOpen ? '-translate-y-[7.25px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </header>

        {/* Layer 6 (z-30 mobile, sm:z-10 desktop): Footer */}
        <footer className="absolute inset-x-0 bottom-0 z-30 sm:z-10 flex items-end justify-between px-6 pb-5 sm:px-10 sm:pb-8 font-hn text-xs sm:text-sm leading-relaxed text-cream">
          <div
            className="anim-fade-up"
            style={{ animationDelay: `${ANIMATION_DELAYS.footerLeft}ms` }}
          >
            {FOOTER_LEFT_LINES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div
            className="anim-fade-up text-right"
            style={{ animationDelay: `${ANIMATION_DELAYS.footerRight}ms` }}
          >
            {FOOTER_RIGHT_LINES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </footer>

        {/* Layer 7 (z-40, sm:hidden): Mobile Drawer Backdrop & Panel */}
        <div
          aria-hidden={!menuOpen}
          onClick={() => setMenuOpen(false)}
          className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 sm:hidden ${
            menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />

        <aside
          aria-label="Mobile Navigation Drawer"
          aria-hidden={!menuOpen}
          className={`fixed inset-y-0 right-0 z-40 flex w-[80%] max-w-sm flex-col justify-between bg-[#141414] px-8 py-10 transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] sm:hidden ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Close button inside drawer (z-50) */}
          <button
            type="button"
            aria-label="Close navigation drawer"
            onClick={() => setMenuOpen(false)}
            className={`absolute right-6 top-6 z-50 text-cream transition-all duration-300 cursor-pointer ${
              menuOpen ? 'rotate-0 opacity-100 delay-300' : 'rotate-90 opacity-0'
            }`}
          >
            <X size={26} strokeWidth={1.5} />
          </button>

          {/* Top: Site Index */}
          <div className="mt-12">
            <p
              className={`mb-6 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ${
                menuOpen
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${ANIMATION_DELAYS.drawerSiteIndexLabel}ms`
                  : '0ms',
              }}
            >
              Site Index
            </p>

            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-hn text-4xl text-cream transition-all duration-500 ${
                    menuOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                  style={{ transitionDelay: getDrawerNavDelay(i, menuOpen) }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Bottom: Find Me */}
          <div>
            <p
              className={`mb-4 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ${
                menuOpen
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${ANIMATION_DELAYS.drawerFindMeLabel}ms`
                  : '0ms',
              }}
            >
              Find Me
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-2 font-hn text-sm">
              {SOCIAL_LINKS.map((item, i) => (
                <span
                  key={item}
                  className={`text-cream cursor-default transition-all duration-500 ${
                    menuOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-4 opacity-0'
                  }`}
                  style={{ transitionDelay: getDrawerSocialDelay(i, menuOpen) }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Content Sections Directly Below the Hero */}
      <MarqueeSection />
      <AboutSection onOpenContact={() => handleOpenContact()} />
      <ServicesSection />
      <ProjectsSection
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Last page: Contact card that pops in at the end of the site */}
      <ContactSection />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        initialProject={contactProject}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
