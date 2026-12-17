import { FLAGSHIP_SYSTEMS } from '../../data/flagshipSystems';

export function SystemsShowcase() {
  return (
    <section
      id="systems"
      className="relative z-10 border-t border-[rgba(196,181,253,0.1)] bg-[#070709]/92 py-16 backdrop-blur-sm sm:py-20"
    >
      <div className="mx-auto max-w-[1520px] px-4 sm:px-8 lg:px-12">
        {/* Centered Section Header */}
        <div className="mx-auto mb-10 max-w-3xl border-b border-[rgba(196,181,253,0.1)] pb-7 text-center sm:mb-12 sm:pb-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
            System Architecture
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F5F4F8] sm:text-5xl">
            How Our Systems Work
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#9B99AD] sm:text-base">
            Architectural breakdown of 9 flagship MODEX platforms—focusing strictly on
            the problem solved and internal execution pipeline.
          </p>
        </div>

        {/* Responsive Symmetrical Bento Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FLAGSHIP_SYSTEMS.map((sys) => (
            <article
              key={sys.id}
              className="bento-card flex h-full flex-col justify-between p-5 transition-all sm:p-6 lg:p-7"
            >
              <div>
                <span className="block text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                  {sys.category}
                </span>

                <h3 className="mt-2.5 font-display text-xl leading-snug font-bold text-[#F5F4F8] sm:mt-3 md:min-h-[3.25rem] lg:text-2xl">
                  {sys.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#9B99AD] md:min-h-[4.2rem]">
                  {sys.summary}
                </p>
              </div>

              {/* Uniform Execution Flow Box */}
              <div className="mt-5 flex-1 rounded-2xl border border-[rgba(196,181,253,0.1)] bg-[#070709]/80 p-4 sm:mt-6 sm:p-5">
                <div className="mb-3 text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
                  Execution Flow
                </div>
                <ol className="space-y-2.5">
                  {sys.howItWorks.map((step, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start gap-3 text-xs leading-relaxed text-[#F5F4F8]/90"
                    >
                      <span className="shrink-0 font-semibold text-[#C4B5FD]">
                        0{sIdx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
