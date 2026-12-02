import { PORTFOLIO_DATA, type SectionId } from '../data/portfolioData';
import { ACCENT_STYLES } from '../styles/accents';
import { ExternalActionButton } from './ActionButton';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

interface ContactSlideProps {
  onNavigate: (section: SectionId) => void;
}

export function ContactSlide({ onNavigate }: ContactSlideProps) {
  const { contact, home } = PORTFOLIO_DATA;
  const resumeHref = home.resumeAvailable ? home.resumeUrl : '';

  return (
    <section className="animate-slide-reveal">
      <h1 className="text-4xl sm:text-[44px] font-extrabold tracking-tight text-[#0B2619]">
        {contact.heading}
      </h1>
      <p className="mt-2 text-base font-medium text-[#446353]">
        {contact.subtitle}
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {contact.cards.map((card) => {
          const accent = ACCENT_STYLES[card.accentVariant];

          return (
            <a
              key={card.id}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className={`group rounded-3xl border ${accent.cardBorder} ${accent.hoverBorder} bg-white p-5 sm:p-6 flex items-center justify-between gap-4 transition-all hover:-translate-y-0.5 shadow-[0_10px_28px_-14px_rgba(22,163,74,0.12)] hover:shadow-[0_14px_32px_-14px_rgba(22,163,74,0.22)] min-h-[92px]`}
            >
              <div className="min-w-0">
                <span
                  className={`block h-1 w-6 rounded-full ${accent.bar}`}
                  aria-hidden="true"
                />
                <div
                  className={`mt-2.5 text-xs font-bold tracking-[0.14em] uppercase ${accent.metricText}`}
                >
                  {card.label}
                </div>
                <div className="mt-1 text-base sm:text-xl font-bold text-[#0B2619] break-all">
                  {card.value}
                </div>
              </div>

              <ArrowUpRightIcon
                className={`h-5 w-5 shrink-0 ${accent.iconText} transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
              />
            </a>
          );
        })}
      </div>

      <p className="mt-6 text-sm sm:text-[15px] font-medium text-[#446353]">
        {contact.footerPrompt}
      </p>

      <div className="mt-3.5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#86EFAC] bg-white hover:bg-[#F0FDF4] hover:border-[#22C55E] text-[#0F3D24] font-semibold px-6 min-h-[44px] text-sm transition-all cursor-pointer"
        >
          <span>{contact.backLabel}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </button>

        <ExternalActionButton
          label="Resume"
          url={resumeHref}
          variant="secondary"
          disabledTooltip="Coming soon"
          compact
        />
      </div>
    </section>
  );
}
