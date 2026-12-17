'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PhoneFilledIcon, WhatsAppIcon } from '../icons/SolidIcons';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'systems', label: 'Architecture' },
  { id: 'catalog', label: 'Projects (1,100+)' },
  { id: 'research', label: 'Journal Guide' },
  { id: 'services', label: 'Services' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-3 sm:top-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1520px] rounded-2xl border border-[rgba(196,181,253,0.16)] bg-[#0E0E14]/85 px-4 backdrop-blur-xl sm:px-7">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="group flex items-center gap-3">
            <img
              src="/modex-logo.jpg"
              alt="MODEX Solutions emblem"
              className="h-9 w-9 rounded-xl border border-[#D4AF37]/40 object-cover transition-colors group-hover:border-[#D4AF37] sm:h-10 sm:w-10"
            />
            <div className="leading-none">
              <span className="font-display text-sm font-bold tracking-wide text-[#F5F4F8] sm:text-base">
                MODEX
              </span>
              <span className="block text-[10px] font-medium tracking-[0.18em] text-[#C4B5FD] uppercase sm:text-[11px]">
                Solutions
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : 'text-[#9B99AD] hover:text-[#F5F4F8]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:+919642434880"
              className="hidden items-center gap-2 rounded-xl border border-[rgba(196,181,253,0.18)] bg-[#15141F] px-4 py-2 text-xs font-semibold text-[#F5F4F8] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] sm:inline-flex"
            >
              <PhoneFilledIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
              +91 9642434880
            </a>
            <a
              href="https://wa.me/919642434880?text=Hello%20MODEX%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-3.5 py-2 text-xs font-bold tracking-wide text-[#070709] transition-transform hover:scale-[1.02] sm:px-4"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(196,181,253,0.16)] bg-[#15141F] text-[#F5F4F8] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[rgba(196,181,253,0.12)] py-3 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-xs font-semibold ${
                    activeSection === link.id
                      ? 'bg-[#D4AF37]/15 text-[#D4AF37]'
                      : 'bg-[#15141F] text-[#F5F4F8]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="tel:+919642434880"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[rgba(196,181,253,0.18)] bg-[#070709] py-2.5 text-xs font-semibold text-[#D4AF37]"
            >
              <PhoneFilledIcon className="h-3.5 w-3.5" />
              Call +91 9642434880
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
