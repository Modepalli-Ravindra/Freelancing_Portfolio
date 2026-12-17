'use client';

import { useMemo, useState } from 'react';
import { DOMAINS } from '../../data/domains';
import { ALL_PROJECTS, PROJECTS_BY_DOMAIN } from '../../data/projects';
import { DomainSlug, ProjectItem } from '../../types/project';
import { SearchFilledIcon } from '../icons/SolidIcons';

interface DomainCatalogProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PAGE_SIZE = 12;

export function DomainCatalog({ onSelectProject }: DomainCatalogProps) {
  const [selectedDomain, setSelectedDomain] = useState<'all' | DomainSlug>('ai');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filteredProjects = useMemo(() => {
    const base =
      selectedDomain === 'all' ? ALL_PROJECTS : PROJECTS_BY_DOMAIN[selectedDomain];
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.problemStatement.toLowerCase().includes(q) ||
        p.abstract.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        (p.techStack && p.techStack.some((t) => t.toLowerCase().includes(q)))
    );
  }, [selectedDomain, query]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredProjects.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const activeMeta = DOMAINS.find((d) => d.slug === selectedDomain);

  const handleDomainChange = (slug: 'all' | DomainSlug) => {
    setSelectedDomain(slug);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  return (
    <section
      id="catalog"
      className="relative z-10 border-t border-[rgba(196,181,253,0.1)] bg-[#070709]/95 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1520px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-7 flex flex-col justify-between gap-6 border-b border-[rgba(196,181,253,0.1)] pb-7 sm:mb-8 sm:pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
              Project Catalog
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F5F4F8] sm:text-5xl">
              1,100+ Domain Architectures
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9B99AD] sm:text-base">
              100 modern project concepts across each of 11 specialized domains—complete
              with problem statements, abstracts, and interactive UI previews.
            </p>
          </div>

          <div className="w-full lg:w-[420px]">
            <label className="relative block">
              <SearchFilledIcon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#C4B5FD]" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search title, problem, or stack..."
                className="w-full rounded-2xl border border-[rgba(196,181,253,0.18)] bg-[#15141F] py-3.5 pr-4 pl-11 text-sm text-[#F5F4F8] placeholder-[#9B99AD] focus:border-[#D4AF37] focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* 11 Domain Selector Tabs: Horizontal Swipe Rail on Mobile/Tablet, Wrapped Grid on Desktop */}
        <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-2 md:mb-6 md:flex-wrap md:overflow-visible md:pb-0">
          <button
            type="button"
            onClick={() => handleDomainChange('all')}
            className={`shrink-0 rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
              selectedDomain === 'all'
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070709]'
                : 'border-[rgba(196,181,253,0.14)] bg-[#15141F] text-[#9B99AD] hover:border-[#C4B5FD]/40 hover:text-[#F5F4F8]'
            }`}
          >
            All Domains ({ALL_PROJECTS.length})
          </button>
          {DOMAINS.map((domain) => {
            const active = selectedDomain === domain.slug;
            return (
              <button
                key={domain.slug}
                type="button"
                onClick={() => handleDomainChange(domain.slug)}
                className={`shrink-0 rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070709]'
                    : 'border-[rgba(196,181,253,0.14)] bg-[#15141F] text-[#9B99AD] hover:border-[#C4B5FD]/40 hover:text-[#F5F4F8]'
                }`}
              >
                {domain.shortName} ({domain.count})
              </button>
            );
          })}
        </div>

        {/* Active Domain Context Strip */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(196,181,253,0.14)] bg-[#15141F]/80 px-4 py-3.5 sm:mb-8 sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#D4AF37]" />
            <span className="text-sm font-semibold text-[#F5F4F8]">
              {activeMeta ? activeMeta.name : 'All 11 Engineering Domains'}
            </span>
            <span className="hidden text-xs text-[#9B99AD] md:inline">
              — {activeMeta ? activeMeta.tagline : 'Unified search across all 1,100 project blueprints.'}
            </span>
          </div>
          <span className="text-xs font-semibold text-[#D4AF37]">
            {filteredProjects.length} matching
          </span>
        </div>

        {/* Wide Responsive Bento Grid */}
        {pageItems.length === 0 ? (
          <div className="bento-card p-12 text-center text-sm text-[#9B99AD]">
            No projects matched &quot;{query}&quot;. Try clearing your search or selecting All Domains.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageItems.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="bento-card group flex h-full cursor-pointer flex-col justify-between p-5 transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between text-[11px] font-semibold">
                    <span className="tracking-wider text-[#D4AF37] uppercase">
                      {project.id}
                    </span>
                    <span className="text-[#9B99AD] capitalize">
                      {project.sampleUI.layoutType} view
                    </span>
                  </div>

                  <h3 className="line-clamp-2 min-h-[3.1rem] font-display text-lg leading-snug font-bold text-[#F5F4F8] transition-colors group-hover:text-[#C4B5FD]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-2 min-h-[2.4rem] text-xs leading-relaxed text-[#9B99AD]">
                    {project.problemStatement}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-[rgba(196,181,253,0.1)] bg-[#070709]/80 p-3">
                    <div className="min-w-0">
                      <span className="block truncate text-[10px] text-[#9B99AD]">
                        {project.sampleUI.primaryMetricLabel}
                      </span>
                      <span className="text-sm font-bold text-[#F5F4F8]">
                        {project.sampleUI.primaryMetricValue}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="block truncate text-[10px] text-[#9B99AD]">
                        {project.sampleUI.secondaryMetricLabel}
                      </span>
                      <span className="text-sm font-bold text-[#D4AF37]">
                        {project.sampleUI.secondaryMetricValue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[rgba(196,181,253,0.08)] pt-3">
                  <span className="truncate pr-2 text-[11px] text-[#9B99AD]">
                    {project.techStack
                      ? project.techStack.slice(0, 3).join(' · ')
                      : 'Architecture Blueprint'}
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-[#C4B5FD] group-hover:text-[#D4AF37]">
                    Inspect →
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Responsive Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[rgba(196,181,253,0.12)] bg-[#15141F]/60 px-4 py-4 text-xs sm:flex-row sm:px-5">
            <span className="text-[#9B99AD]">
              Page <strong className="text-[#F5F4F8]">{safePage}</strong> of{' '}
              <strong className="text-[#F5F4F8]">{totalPages}</strong>
            </span>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-xl border border-[rgba(196,181,253,0.18)] bg-[#0E0E14] px-3 py-2 font-medium text-[#F5F4F8] disabled:opacity-35 hover:border-[#D4AF37] sm:px-3.5"
              >
                Prev
              </button>

              {Array.from({ length: Math.min(5, totalPages) }, (_, idx) => {
                const start = Math.max(1, Math.min(safePage - 2, totalPages - 4));
                const pageNum = start + idx;
                if (pageNum > totalPages) return null;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`rounded-xl border px-3 py-2 font-semibold sm:px-3.5 ${
                      pageNum === safePage
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070709]'
                        : 'border-[rgba(196,181,253,0.14)] bg-[#0E0E14] text-[#9B99AD] hover:text-[#F5F4F8]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-xl border border-[rgba(196,181,253,0.18)] bg-[#0E0E14] px-3 py-2 font-medium text-[#F5F4F8] disabled:opacity-35 hover:border-[#D4AF37] sm:px-3.5"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
