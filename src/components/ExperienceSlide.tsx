import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ACCENT_STYLES } from '../styles/accents';
import { ExternalActionButton } from './ActionButton';

export function ExperienceSlide() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section className="animate-slide-reveal">
      <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#0B2619]">
          {experience.heading}
        </h1>
        <p className="text-sm font-medium text-[#5C7D6C]">{experience.hint}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {experience.items.map((item) => {
          const accent = ACCENT_STYLES[item.accentVariant];
          const buttonGridCols =
            item.buttons.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1';

          return (
            <article
              key={item.number}
              className={`rounded-3xl border ${accent.cardBorder} bg-white p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(22,163,74,0.14)] flex flex-col justify-between transition-colors ${accent.hoverBorder}`}
            >
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className={`h-1.5 w-7 rounded-full ${accent.bar}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-sm font-bold ${accent.metricText}`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {item.number}
                  </span>
                </div>

                <h2 className="mt-4 text-xl sm:text-[23px] font-extrabold tracking-tight leading-snug text-[#0B2619]">
                  {item.title}
                </h2>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {item.roleChips.map((chip) => (
                    <span
                      key={chip}
                      className={`rounded-full border ${accent.pillBorder} ${accent.pillBg} ${accent.pillText} px-3.5 py-1 text-xs sm:text-[13px] font-semibold`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed font-medium text-[#446353]">
                  {item.description}
                </p>

                {item.highlights && (
                  <div className="mt-4 rounded-2xl border border-[#D4F3E0] bg-[#F1FBF5] p-3.5 text-xs sm:text-[13px] leading-relaxed font-medium text-[#166534]">
                    {item.highlights}
                  </div>
                )}
              </div>

              <div className={`mt-5 grid ${buttonGridCols} gap-3`}>
                {item.buttons.map((button) => (
                  <ExternalActionButton
                    key={button.label}
                    label={button.label}
                    url={button.url}
                    variant={button.variant}
                    disabledTooltip={button.tooltipWhenMissing ?? 'Coming soon'}
                    fullWidth
                    compact
                  />
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
