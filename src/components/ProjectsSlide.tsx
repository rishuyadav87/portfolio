import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ACCENT_STYLES } from '../styles/accents';
import { ExternalActionButton } from './ActionButton';

export function ProjectsSlide() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <section className="animate-slide-reveal">
      <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#0B2619]">
          {projects.heading}
        </h1>
        <p className="text-sm font-medium text-[#5C7D6C]">{projects.hint}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {projects.items.map((project) => {
          const accent = ACCENT_STYLES[project.accentVariant];

          return (
            <article
              key={project.number}
              className={`rounded-3xl border ${accent.cardBorder} bg-white p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(22,163,74,0.14)] flex flex-col justify-between transition-colors ${accent.hoverBorder}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-1.5 w-7 rounded-full ${accent.bar}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-sm font-bold ${accent.metricText}`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {project.number}
                    </span>
                  </div>

                  <span
                    className={`rounded-full border ${accent.badgeBorder} ${accent.badgeBg} ${accent.badgeText} px-3 py-1 text-[11px] font-bold tracking-[0.06em] uppercase`}
                  >
                    {project.badge}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl sm:text-[27px] font-extrabold tracking-tight text-[#0B2619]">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm sm:text-[15px] font-medium text-[#446353]">
                  {project.subtitle}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full border ${accent.pillBorder} ${accent.pillBg} ${accent.pillText} px-3 py-1 text-xs font-medium`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-[#D4F3E0] bg-[#F1FBF5] p-3"
                    >
                      <div
                        className={`text-lg sm:text-xl font-extrabold tracking-tight ${accent.metricText}`}
                      >
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#446353]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <ExternalActionButton
                  label="Code"
                  url={project.codeUrl}
                  variant="secondary"
                  fullWidth
                  compact
                />
                <ExternalActionButton
                  label="Live site"
                  url={project.liveUrl}
                  variant="primary"
                  fullWidth
                  compact
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom In-Progress Strip */}
      <div className="mt-4 rounded-2xl border border-[#CBEAD8] bg-white px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-[0_8px_24px_-14px_rgba(22,163,74,0.1)]">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          <span className="font-bold text-[#0B2619] text-sm sm:text-base">
            {projects.buildingStrip.title}
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#5C7D6C]">
            {projects.buildingStrip.detail}
          </span>
        </div>

        <span className="rounded-full border border-[#86EFAC] bg-[#F0FDF4] px-3 py-1 text-[11px] font-bold tracking-[0.08em] uppercase text-[#166534]">
          {projects.buildingStrip.badge}
        </span>
      </div>
    </section>
  );
}
