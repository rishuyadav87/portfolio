import { ArrowUpRightIcon } from './Icons';

interface ExternalActionButtonProps {
  label: string;
  url: string;
  variant?: 'primary' | 'secondary';
  disabledTooltip?: string;
  fullWidth?: boolean;
  compact?: boolean;
}

/**
 * Renders an external link pill when a URL is present, or a disabled button
 * with a "Coming soon" tooltip when the link or asset is pending.
 */
export function ExternalActionButton({
  label,
  url,
  variant = 'secondary',
  disabledTooltip = 'Coming soon',
  fullWidth = false,
  compact = false,
}: ExternalActionButtonProps) {
  const sizeClasses = compact
    ? 'px-5 py-2.5 text-sm min-h-[44px]'
    : 'px-6 py-3 text-sm sm:text-[15px] min-h-[44px]';
  const widthClasses = fullWidth ? 'w-full' : '';

  if (!url) {
    return (
      <span
        className={`group relative inline-flex ${widthClasses}`}
        title={disabledTooltip}
      >
        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label={`${label} (${disabledTooltip})`}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D1FAE5] bg-[#F4FBF7] text-[#5C7D6C] font-semibold cursor-not-allowed opacity-80 ${sizeClasses} ${widthClasses}`}
        >
          <span>{label}</span>
          <ArrowUpRightIcon className="h-4 w-4 opacity-70" />
        </button>
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0B2619] px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          {disabledTooltip}
        </span>
      </span>
    );
  }

  const activeVariantClasses =
    variant === 'primary'
      ? 'bg-[#4ADE80] hover:bg-[#22C55E] text-[#052E16] font-bold shadow-[0_8px_18px_-8px_rgba(34,197,94,0.45)]'
      : 'border border-[#86EFAC] bg-white hover:bg-[#F0FDF4] hover:border-[#22C55E] text-[#0F3D24] font-semibold';

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-1.5 rounded-full transition-all ${activeVariantClasses} ${sizeClasses} ${widthClasses}`}
    >
      <span>{label}</span>
      <ArrowUpRightIcon className="h-4 w-4" />
    </a>
  );
}
