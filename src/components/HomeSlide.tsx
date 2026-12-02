import { PORTFOLIO_DATA, type SectionId } from '../data/portfolioData';
import { ExternalActionButton } from './ActionButton';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

interface HomeSlideProps {
  onNavigate: (section: SectionId) => void;
}

export function HomeSlide({ onNavigate }: HomeSlideProps) {
  const { home } = PORTFOLIO_DATA;
  const resumeHref = home.resumeAvailable ? home.resumeUrl : '';

  return (
    <section className="animate-slide-reveal grid grid-cols-1 lg:grid-cols-[1.08fr_0.95fr] gap-8 lg:gap-12 items-center">
      {/* Left Intro Column */}
      <div>
        <p className="text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase text-[#16A34A]">
          {home.eyebrow}
        </p>

        <h1 className="mt-2.5 text-5xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.03] text-[#0B2619]">
          {home.name}
        </h1>

        <p className="mt-2.5 text-xl sm:text-[22px] font-medium text-[#446353]">
          {home.role}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {home.coreStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-1.5 text-sm font-medium text-[#166534]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4ADE80] hover:bg-[#22C55E] text-[#052E16] font-bold px-6 py-3 min-h-[44px] text-[15px] transition-all shadow-[0_10px_24px_-8px_rgba(34,197,94,0.5)] cursor-pointer"
          >
            <span>See my work</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#86EFAC] bg-white hover:bg-[#F0FDF4] hover:border-[#22C55E] text-[#0F3D24] font-semibold px-6 py-3 min-h-[44px] text-[15px] transition-all cursor-pointer"
          >
            <span>Contact me</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>

          <ExternalActionButton
            label="Resume"
            url={resumeHref}
            variant="secondary"
            disabledTooltip="Coming soon"
          />
        </div>

        <div className="mt-6 flex items-center gap-6">
          {home.socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-medium text-[#446353] hover:text-[#15803D] transition-colors"
            >
              <span>{social.label}</span>
              <ArrowUpRightIcon className="h-4 w-4 text-[#16A34A]" />
            </a>
          ))}
        </div>
      </div>

      {/* Right Details & Stats Column */}
      <div>
        <div className="rounded-3xl border border-[#86EFAC] bg-gradient-to-br from-white via-[#F6FEF9] to-[#E6FAEE] p-6 sm:p-7 shadow-[0_14px_36px_-16px_rgba(22,163,74,0.22)]">
          <dl className="divide-y divide-[#D1FAE5]">
            {home.detailsCard.map((row, index) => (
              <div
                key={row.label}
                className={`flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 ${
                  index === 0
                    ? 'pb-3'
                    : index === home.detailsCard.length - 1
                      ? 'pt-3'
                      : 'py-3'
                }`}
              >
                <dt className="text-xs font-bold tracking-[0.12em] uppercase text-[#16A34A] shrink-0">
                  {row.label}
                </dt>
                <dd className="text-sm sm:text-[15px] font-semibold text-[#0B2619] sm:text-right">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {home.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-[#CBEAD8] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(22,163,74,0.12)]"
            >
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16A34A]">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-[#446353]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
