'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { DEMO_REFERENCE_PAPER, JOURNAL_CLASSIFIER_RULES } from '../../data/researchPapers';

const Architecture3D = dynamic(
  () => import('../three/Architecture3D').then((m) => m.Architecture3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-[210px] w-full rounded-2xl border border-[rgba(196,181,253,0.14)] bg-[#070709] sm:h-[260px]" />
    ),
  }
);

export function ResearchPapers() {
  const paper = DEMO_REFERENCE_PAPER;
  const [activeNode, setActiveNode] = useState(0);
  const [customTitle, setCustomTitle] = useState('');
  const [customAbstract, setCustomAbstract] = useState('');

  const classifierResult = useMemo(() => {
    const text = `${customTitle} ${customAbstract}`.toLowerCase().trim();
    if (!text) return null;

    const scored = JOURNAL_CLASSIFIER_RULES.map((rule) => {
      const hits = rule.keywords.filter((kw) => text.includes(kw));
      return {
        ...rule,
        hits,
        score: hits.length,
      };
    })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.length > 0 ? scored : [JOURNAL_CLASSIFIER_RULES[1]];
  }, [customTitle, customAbstract]);

  return (
    <section
      id="research"
      className="relative z-10 border-t border-[rgba(196,181,253,0.1)] bg-[#070709]/95 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1520px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[rgba(196,181,253,0.1)] pb-7 sm:pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
              {paper.badge}
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F5F4F8] sm:text-5xl">
              Research Paper &amp; Journal Series Guide
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9B99AD] sm:text-base">
              Sample architecture reference demonstrating how manuscripts map to
              Scopus, IEEE, SCIE, Elsevier, Springer, and UGC-CARE journal series.
            </p>
          </div>
          <span className="text-xs font-medium text-[#C4B5FD]">
            {paper.authorsLabel}
          </span>
        </div>

        {/* Wide Responsive Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Bento Column */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="bento-card p-5 sm:p-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
                  Sample Manuscript Overview
                </span>
                <span className="text-xs font-medium text-[#C4B5FD]">
                  IEEE / Scopus Structure
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#F5F4F8] sm:text-2xl">
                {paper.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9B99AD] sm:text-base">
                {paper.abstract}
              </p>
              <p className="mt-4 text-xs leading-relaxed font-medium text-[#C4B5FD]">
                Keywords: {paper.keywords.join(' · ')}
              </p>
            </div>

            {/* Interactive 3D Architecture */}
            <div className="bento-card p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
                  Interactive 3D System Flow
                </span>
                <span className="text-xs text-[#9B99AD]">Select stage below</span>
              </div>

              <Architecture3D activeNode={activeNode} />

              {/* Tablet-Friendly Stage Buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
                {paper.architectureNodes.map((node, idx) => {
                  const selected = idx === activeNode;
                  return (
                    <button
                      key={node.step}
                      type="button"
                      onClick={() => setActiveNode(idx)}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        selected
                          ? 'border-[#D4AF37] bg-[#D4AF37]/12'
                          : 'border-[rgba(196,181,253,0.12)] bg-[#070709] hover:border-[#C4B5FD]/40'
                      }`}
                    >
                      <span className="block text-[10px] font-bold text-[#D4AF37]">
                        Stage {node.step}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-[#F5F4F8]">
                        {node.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 rounded-xl border-l-2 border-[#D4AF37] bg-[#070709]/60 px-4 py-2.5 text-xs text-[#9B99AD]">
                {paper.architectureNodes[activeNode].detail}
              </p>
            </div>

            {/* Benchmark Metrics Bento */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {paper.metrics.map((metric) => (
                <div key={metric.label} className="bento-card p-5">
                  <div className="text-xs font-medium text-[#9B99AD]">{metric.label}</div>
                  <div className="mt-1.5 font-display text-2xl font-bold text-[#D4AF37]">
                    {metric.value}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#9B99AD]">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Bento Column */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="bento-card p-5 sm:p-7">
              <div className="mb-4 text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
                Journal Series &amp; Category Guide
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-medium text-[#9B99AD] uppercase">
                    Primary Journal Category
                  </span>
                  <p className="mt-1 font-display text-lg font-bold text-[#F5F4F8]">
                    {paper.journalClassification.primaryCategory}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-medium text-[#9B99AD] uppercase">
                    Secondary Categories
                  </span>
                  <ul className="mt-2 space-y-1.5">
                    {paper.journalClassification.secondaryCategories.map((cat) => (
                      <li key={cat} className="flex items-center gap-2 text-xs text-[#F5F4F8]/90">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4B5FD]" />
                        <span>{cat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-[11px] font-medium text-[#9B99AD] uppercase">
                    Indexing Series
                  </span>
                  <p className="mt-1.5 text-xs font-semibold text-[#D4AF37]">
                    {paper.journalClassification.indexingDatabases.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-[rgba(196,181,253,0.12)] pt-4">
                  <span className="text-[11px] font-medium text-[#9B99AD] uppercase">
                    Target Academic Journals
                  </span>
                  <div className="mt-3 space-y-2.5">
                    {paper.journalClassification.recommendedJournals.map((j) => (
                      <div
                        key={j.name}
                        className="rounded-2xl border border-[rgba(196,181,253,0.12)] bg-[#070709] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#F5F4F8]">
                            {j.name}
                          </span>
                          <span className="shrink-0 text-xs font-bold text-[#D4AF37]">
                            {j.fitScore}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] font-medium text-[#C4B5FD]">
                          {j.publisher} · {j.series}
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-[#9B99AD]">
                          {j.scope}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Journal Category Matcher */}
            <div className="bento-card p-5 sm:p-7">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                Check Any Paper&apos;s Journal Series
              </div>
              <p className="mb-4 text-xs leading-relaxed text-[#9B99AD]">
                Enter any paper title or abstract keywords to see whether it aligns with
                Scopus, IEEE Xplore, SCIE, Elsevier, Springer, or UGC-CARE venues.
              </p>

              <div className="space-y-3">
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Paper Title (e.g., Hybrid RAG for Medical Triage)"
                  className="w-full rounded-xl border border-[rgba(196,181,253,0.16)] bg-[#070709] px-3.5 py-3 text-xs text-[#F5F4F8] placeholder-[#9B99AD] focus:border-[#D4AF37] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={customAbstract}
                  onChange={(e) => setCustomAbstract(e.target.value)}
                  placeholder="Keywords or short abstract (e.g., blockchain, smart contract, transformer, deep learning, security...)"
                  className="w-full rounded-xl border border-[rgba(196,181,253,0.16)] bg-[#070709] px-3.5 py-3 text-xs text-[#F5F4F8] placeholder-[#9B99AD] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              {classifierResult && (
                <div className="mt-4 space-y-2.5 border-t border-[rgba(196,181,253,0.12)] pt-4">
                  {classifierResult.slice(0, 2).map((match, idx) => (
                    <div
                      key={match.category}
                      className="rounded-2xl border border-[rgba(196,181,253,0.14)] bg-[#070709] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-semibold">
                        <span className="text-[#D4AF37]">
                          {idx === 0 ? 'Primary Match' : 'Secondary Match'}
                        </span>
                        <span className="text-[#C4B5FD]">{match.indexing.join(' · ')}</span>
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-[#F5F4F8]">
                        {match.category}
                      </div>
                      <div className="mt-1.5 text-[11px] text-[#9B99AD]">
                        Recommended Venues: {match.journals.join(' | ')}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
