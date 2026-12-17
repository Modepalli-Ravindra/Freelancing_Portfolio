import { PhoneFilledIcon, WhatsAppIcon } from '../icons/SolidIcons';

const ENGAGEMENT_MODELS = [
  {
    tag: '01',
    title: 'End-to-End SaaS & AI MVPs',
    desc: 'Production MERN and cloud-native platforms built with authentication, billing, and real-time analytics.',
  },
  {
    tag: '02',
    title: 'RAG & Agentic Automation',
    desc: 'Domain-grounded vector/graph retrieval pipelines and autonomous multi-agent workflow systems.',
  },
  {
    tag: '03',
    title: 'Blockchain & Security Systems',
    desc: 'Smart contracts, decentralized storage, cryptographic registries, and zero-trust security pipelines.',
  },
  {
    tag: '04',
    title: 'Research-to-Prototype Builds',
    desc: 'Custom DL/ML experiments, evaluation benchmarks, working implementations, and journal series guidance.',
  },
];

export function ContactFooter() {
  return (
    <footer
      id="services"
      className="relative z-10 border-t border-[rgba(196,181,253,0.1)] bg-[#070709] pt-16 pb-10 sm:pt-20 sm:pb-12"
    >
      <div className="mx-auto max-w-[1520px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10 grid grid-cols-1 gap-6 sm:mb-12 lg:grid-cols-12">
          {/* Contact Bento Card */}
          <div className="bento-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                Freelance Engagements
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F4F8] sm:text-4xl">
                Build with <span className="text-[#D4AF37]">MODEX Solutions</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9B99AD] sm:text-base">
                Need a production AI pipeline, full-stack MERN application, Blockchain
                architecture, or research prototype? Connect directly via Call or WhatsApp.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="tel:+919642434880"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D4AF37] px-6 py-3.5 text-xs font-bold text-[#070709] transition-transform hover:scale-[1.02] sm:w-auto"
              >
                <PhoneFilledIcon className="h-4 w-4" />
                Call +91 9642434880
              </a>
              <a
                href="https://wa.me/919642434880?text=Hello%20MODEX%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20freelance%20project."
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[rgba(196,181,253,0.22)] bg-[#070709] px-6 py-3.5 text-xs font-semibold text-[#F5F4F8] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#D4AF37]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Services Bento Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {ENGAGEMENT_MODELS.map((item) => (
              <div key={item.tag} className="bento-card p-6 transition-all">
                <span className="text-xs font-bold tracking-wider text-[#D4AF37]">
                  {item.tag}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-bold text-[#F5F4F8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9B99AD] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[rgba(196,181,253,0.12)] bg-[#0E0E14] px-5 py-4 text-center text-xs text-[#9B99AD] sm:flex-row sm:px-6 sm:text-left">
          <span className="inline-flex items-center gap-2.5 font-semibold text-[#F5F4F8]">
            <img
              src="/modex-logo.jpg"
              alt="MODEX Solutions"
              className="h-6 w-6 rounded-md border border-[#D4AF37]/40 object-cover"
            />
            © {new Date().getFullYear()} MODEX Solutions
          </span>
          <span className="hidden md:inline">
            AI · ML · DL · RAG · NLP · Gen AI · Agentic · Web3 · Security · MERN
          </span>
          <span className="font-semibold text-[#D4AF37]">+91 9642434880</span>
        </div>
      </div>
    </footer>
  );
}
