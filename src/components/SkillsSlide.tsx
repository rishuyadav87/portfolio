import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ACCENT_STYLES } from '../styles/accents';

export function SkillsSlide() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section className="animate-slide-reveal">
      <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#0B2619] mb-4">
        {skills.heading}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.categories.map((category) => {
          const accent = ACCENT_STYLES[category.accentVariant];

          return (
            <div
              key={category.title}
              className={`rounded-3xl border ${accent.cardBorder} bg-white p-4 sm:p-5 shadow-[0_10px_28px_-14px_rgba(22,163,74,0.12)] ${
                category.fullWidth ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${accent.dot}`}
                  aria-hidden="true"
                />
                <h2 className="text-base sm:text-[17px] font-bold text-[#0B2619]">
                  {category.title}
                </h2>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border ${accent.pillBorder} ${accent.pillBg} ${accent.pillText} px-3 py-1 text-xs sm:text-[13px] font-medium`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom 4-Column Credential Strip */}
      <div className="mt-4 rounded-3xl border border-[#CBEAD8] bg-white p-4 sm:px-6 sm:py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#D1FAE5] shadow-[0_10px_28px_-14px_rgba(22,163,74,0.1)]">
        {skills.highlights.map((item, idx) => {
          const accent = ACCENT_STYLES[item.accentVariant];
          const spacingClass =
            idx === 0
              ? 'lg:pr-5'
              : idx === skills.highlights.length - 1
                ? 'lg:pl-5'
                : 'lg:px-5';

          return (
            <div
              key={item.title}
              className={`flex items-start gap-2.5 ${spacingClass}`}
            >
              <span
                className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${accent.dot}`}
                aria-hidden="true"
              />
              <div>
                <div className="font-bold text-sm sm:text-[15px] text-[#0B2619]">
                  {item.title}
                </div>
                <div className="mt-0.5 text-xs sm:text-[13px] font-medium text-[#5C7D6C]">
                  {item.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
