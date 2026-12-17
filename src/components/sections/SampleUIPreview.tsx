'use client';

import { useState } from 'react';
import { SampleUIConfig } from '../../types/project';

interface SampleUIPreviewProps {
  title: string;
  config: SampleUIConfig;
}

export function SampleUIPreview({ title, config }: SampleUIPreviewProps) {
  const [activeModule, setActiveModule] = useState(0);
  const {
    layoutType,
    primaryMetricLabel,
    primaryMetricValue,
    secondaryMetricLabel,
    secondaryMetricValue,
    modules,
  } = config;

  return (
    <div className="overflow-hidden rounded-2xl border border-[rgba(196,181,253,0.18)] bg-[#070709]">
      {/* Window Bar */}
      <div className="flex items-center justify-between border-b border-[rgba(196,181,253,0.12)] bg-[#15141F] px-4 py-3">
        <span className="text-xs font-semibold text-[#F5F4F8] capitalize">
          {layoutType} Interactive Preview
        </span>
        <span className="text-[11px] font-medium text-[#C4B5FD]">
          System Architecture View
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {/* Metrics Bento */}
        <div className="mb-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[rgba(196,181,253,0.12)] bg-[#0E0E14] p-3.5">
            <div className="text-[11px] font-medium text-[#9B99AD]">{primaryMetricLabel}</div>
            <div className="mt-1 font-display text-2xl font-bold text-[#D4AF37]">
              {primaryMetricValue}
            </div>
          </div>
          <div className="rounded-xl border border-[rgba(196,181,253,0.12)] bg-[#0E0E14] p-3.5">
            <div className="text-[11px] font-medium text-[#9B99AD]">{secondaryMetricLabel}</div>
            <div className="mt-1 font-display text-2xl font-bold text-[#C4B5FD]">
              {secondaryMetricValue}
            </div>
          </div>
        </div>

        {/* Interactive Module Switcher */}
        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {modules.map((mod, idx) => {
            const selected = idx === activeModule;
            return (
              <button
                key={mod}
                type="button"
                onClick={() => setActiveModule(idx)}
                className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                  selected
                    ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#D4AF37]'
                    : 'border-[rgba(196,181,253,0.12)] bg-[#0E0E14] text-[#9B99AD] hover:text-[#F5F4F8]'
                }`}
              >
                <span className="block text-[10px] opacity-65">Stage 0{idx + 1}</span>
                <span className="block truncate font-medium">{mod}</span>
              </button>
            );
          })}
        </div>

        {/* Layout-Specific Render */}
        {layoutType === 'terminal' && (
          <div className="rounded-xl border border-[rgba(196,181,253,0.12)] bg-[#0E0E14] p-4 text-xs text-[#9B99AD]">
            <div className="mb-2 font-semibold text-[#F5F4F8]">
              Runtime Execution · {modules[activeModule]}
            </div>
            <div className="space-y-1 text-[11px] leading-relaxed">
              <p className="text-[#C4B5FD]">Executing stage: {modules[activeModule]}</p>
              <p className="text-[#F5F4F8]">
                Verified {title} — Stage 0{activeModule + 1} ({primaryMetricValue})
              </p>
              <p>
                Telemetry: {secondaryMetricLabel} = {secondaryMetricValue}
              </p>
            </div>
          </div>
        )}

        {layoutType === 'pipeline' && (
          <div className="rounded-xl border border-[rgba(196,181,253,0.12)] bg-[#0E0E14] p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[#9B99AD]">
              <span className="font-semibold text-[#F5F4F8]">
                Active Stage: {modules[activeModule]}
              </span>
              <span className="text-[#C4B5FD]">4-Stage Flow</span>
            </div>
            <div className="flex items-center gap-2">
              {modules.map((m, idx) => (
                <div
                  key={m}
                  className={`h-2.5 flex-1 rounded-full transition-colors ${
                    idx <= activeModule ? 'bg-[#D4AF37]' : 'bg-[rgba(196,181,253,0.16)]'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {(layoutType === 'analytics' || layoutType === 'dashboard') && (
          <div className="rounded-xl border border-[rgba(196,181,253,0.12)] bg-[#0E0E14] p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[#9B99AD]">
              <span className="font-semibold text-[#F5F4F8]">
                {modules[activeModule]} Telemetry
              </span>
              <span className="font-semibold text-[#D4AF37]">{primaryMetricValue}</span>
            </div>
            <div className="flex h-16 items-end gap-1.5">
              {[38, 62, 51, 78, 69, 91, 84, 96, 74, 88].map((val, idx) => {
                const highlight = (idx + activeModule) % 4 === 0;
                return (
                  <div
                    key={idx}
                    style={{ height: `${Math.max(22, (val + activeModule * 7) % 100)}%` }}
                    className={`flex-1 rounded-t-md transition-all ${
                      highlight ? 'bg-[#D4AF37]' : 'bg-[#C4B5FD]/30'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}

        {layoutType === 'graph' && (
          <div className="rounded-xl border border-[rgba(196,181,253,0.12)] bg-[#0E0E14] p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[#F5F4F8]">
              <span className="font-semibold">
                Topology Node: {modules[activeModule]}
              </span>
              <span className="text-[#C4B5FD]">Connected Graph</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-[11px] font-medium">
              <div className="rounded-lg border border-[rgba(196,181,253,0.15)] bg-[#070709] p-2.5 text-[#9B99AD]">
                Input Stream
              </div>
              <div className="rounded-lg border border-[#D4AF37] bg-[#D4AF37]/12 p-2.5 text-center text-[#D4AF37]">
                {modules[activeModule]}
              </div>
              <div className="rounded-lg border border-[rgba(196,181,253,0.15)] bg-[#070709] p-2.5 text-right text-[#C4B5FD]">
                Verified Output
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
