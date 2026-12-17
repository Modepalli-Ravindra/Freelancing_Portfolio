'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectItem } from '../../types/project';
import { SampleUIPreview } from './SampleUIPreview';
import { PhoneFilledIcon, WhatsAppIcon } from '../icons/SolidIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const waUrl = `https://wa.me/919642434880?text=${encodeURIComponent(
    `Hello MODEX Solutions, I want to build or customize: ${project.title} (${project.id.toUpperCase()})`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070709]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[rgba(196,181,253,0.22)] bg-[#0E0E14] p-4 sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[rgba(196,181,253,0.12)] pb-5">
          <div>
            <div className="mb-2 flex items-center gap-3 text-xs font-semibold tracking-wider uppercase">
              <span className="text-[#D4AF37]">{project.id}</span>
              <span className="text-[#9B99AD]">·</span>
              <span className="text-[#C4B5FD]">{project.domain}</span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F4F8] sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="rounded-xl border border-[rgba(196,181,253,0.2)] bg-[#15141F] p-2.5 text-[#9B99AD] transition-colors hover:border-[#D4AF37] hover:text-[#F5F4F8]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[rgba(196,181,253,0.12)] bg-[#15141F] p-5">
              <h4 className="mb-2 text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
                Problem Statement
              </h4>
              <p className="text-sm leading-relaxed text-[#F5F4F8]/90">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-2xl border border-[rgba(196,181,253,0.12)] bg-[#15141F] p-5">
              <h4 className="mb-2 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                System Abstract
              </h4>
              <p className="text-sm leading-relaxed text-[#9B99AD]">
                {project.abstract}
              </p>
            </div>
          </div>

          {project.techStack && project.techStack.length > 0 && (
            <div>
              <h4 className="mb-2 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                Technology Stack
              </h4>
              <p className="text-sm font-medium text-[#F5F4F8]">
                {project.techStack.join(' · ')}
              </p>
            </div>
          )}

          <div>
            <h4 className="mb-2.5 text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
              Sample UI Architecture
            </h4>
            <SampleUIPreview title={project.title} config={project.sampleUI} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(196,181,253,0.12)] pt-5">
            <a
              href="tel:+919642434880"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4B5FD] hover:text-[#F5F4F8]"
            >
              <PhoneFilledIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
              Direct Call: +91 9642434880
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#D4AF37] px-6 py-3 text-xs font-bold text-[#070709] transition-transform hover:scale-[1.02]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Request via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
