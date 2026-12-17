'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { PhoneFilledIcon, WhatsAppIcon } from '../icons/SolidIcons';

const HeroStage3D = dynamic(
  () => import('../three/HeroStage3D').then((m) => m.HeroStage3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-[270px] w-full sm:h-[380px] lg:h-[490px]" />
    ),
  }
);

interface HeroProps {
  scrollProgress: number;
}

const HERO_BENTO_TILES = [
  {
    eyebrow: 'Catalog Depth',
    metric: '1,100+',
    metricTone: 'text-[#F5F4F8]',
    desc: 'Structured architectures with problem statements & sample UIs',
    href: '#catalog',
  },
  {
    eyebrow: 'Domains',
    metric: '11',
    metricTone: 'text-[#D4AF37]',
    desc: 'AI, ML, DL, RAG, NLP, Gen AI, Agentic, Web3, Security & MERN',
    href: '#catalog',
  },
  {
    eyebrow: 'Flagship Systems',
    metric: '09',
    metricTone: 'text-[#C4B5FD]',
    desc: 'Production platforms detailed by internal pipeline & workflow',
    href: '#systems',
  },
  {
    eyebrow: 'Direct Desk',
    metric: '9642434880',
    metricTone: 'text-[#D4AF37]',
    desc: 'Custom MVPs, automation & research prototype builds',
    href: 'tel:+919642434880',
  },
];

export function Hero({ scrollProgress }: HeroProps) {
  return (
    <section
      id="top"
      className="relative z-10 flex flex-col justify-between px-4 pt-24 pb-10 sm:px-8 sm:pt-28 lg:min-h-screen lg:px-12 lg:pt-32"
    >
      <div className="mx-auto my-auto w-full max-w-[1520px] py-2 sm:py-4 lg:py-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 shrink-0 bg-[#D4AF37]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C4B5FD] uppercase sm:text-xs sm:tracking-[0.2em]">
                MODEX Solutions · Engineering Studio
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl leading-[1.05] font-bold tracking-[-0.03em] text-[#F5F4F8] sm:mt-5 sm:text-5xl md:text-6xl xl:text-[4.55rem]">
              Engineered Intelligence.
              <br />
              <span className="text-[#D4AF37]">Built</span> for{' '}
              <span className="text-[#C4B5FD]">Production.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#9B99AD] sm:mt-6 sm:text-base lg:text-lg">
              Full-cycle engineering across AI, Machine &amp; Deep Learning, RAG,
              NLP, Generative &amp; Agentic AI, Blockchain, Cyber Security, MERN,
              and Autonomous Workflow Systems.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#catalog"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-[#D4AF37] px-6 py-3.5 text-xs font-bold text-[#070709] transition-transform hover:scale-[1.02] sm:w-auto sm:px-7 sm:py-4 sm:text-sm"
              >
                Explore 1,100+ Projects
              </a>

              <a
                href="https://wa.me/919642434880?text=Hello%20MODEX%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[rgba(196,181,253,0.24)] bg-[#0E0E14]/90 px-5 py-3.5 text-xs font-semibold text-[#F5F4F8] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] sm:w-auto sm:px-6 sm:py-4 sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#D4AF37]" />
                WhatsApp
              </a>

              <a
                href="tel:+919642434880"
                className="inline-flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#C4B5FD] transition-colors hover:text-[#F5F4F8] sm:justify-start sm:px-3 sm:py-3 sm:text-sm"
              >
                <PhoneFilledIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                +91 9642434880
              </a>
            </div>
          </motion.div>

          {/* Right Responsive Unboxed Blender 3D Project Model Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6"
          >
            <HeroStage3D scrollProgress={scrollProgress} />
          </motion.div>
        </div>
      </div>

      {/* Wide-Spread Responsive Bottom Bento Dock */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-8 w-full max-w-[1520px]"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_BENTO_TILES.map((tile) => (
            <a
              key={tile.eyebrow}
              href={tile.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[rgba(196,181,253,0.14)] bg-[#0E0E14]/80 p-5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#D4AF37]/50"
            >
              <span className="text-[11px] font-semibold tracking-wider text-[#C4B5FD] uppercase">
                {tile.eyebrow}
              </span>
              <div className="mt-3">
                <div className={`font-display text-2xl font-bold sm:text-3xl ${tile.metricTone}`}>
                  {tile.metric}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#9B99AD]">
                  {tile.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
