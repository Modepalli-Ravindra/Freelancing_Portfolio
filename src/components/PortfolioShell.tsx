'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { SystemsShowcase } from './sections/SystemsShowcase';
import { DomainCatalog } from './sections/DomainCatalog';
import { ResearchPapers } from './sections/ResearchPapers';
import { ContactFooter } from './sections/ContactFooter';
import { ProjectModal } from './sections/ProjectModal';
import { ProjectItem } from '../types/project';

gsap.registerPlugin(ScrollTrigger);

export function PortfolioShell() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('top');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      setScrollProgress(progress);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const sections = ['top', 'systems', 'catalog', 'research', 'services'];
    const triggers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      triggers.forEach((t) => t?.kill());
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#F5F4F8] architectural-grid">
      <Navbar activeSection={activeSection} />

      <main>
        <Hero scrollProgress={scrollProgress} />
        <SystemsShowcase />
        <DomainCatalog onSelectProject={setSelectedProject} />
        <ResearchPapers />
      </main>

      <ContactFooter />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
