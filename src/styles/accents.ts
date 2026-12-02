export type AccentVariant = 'mint' | 'emerald' | 'sage' | 'leaf' | 'forest';

export const ACCENT_STYLES: Record<
  AccentVariant,
  {
    dot: string;
    bar: string;
    cardBorder: string;
    hoverBorder: string;
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    pillBg: string;
    pillBorder: string;
    pillText: string;
    metricText: string;
    iconText: string;
  }
> = {
  mint: {
    dot: 'bg-[#22C55E]',
    bar: 'bg-[#22C55E]',
    cardBorder: 'border-[#BBEFD0]',
    hoverBorder: 'hover:border-[#4ADE80]',
    badgeBg: 'bg-[#DCFCE7]',
    badgeBorder: 'border-[#86EFAC]',
    badgeText: 'text-[#166534]',
    pillBg: 'bg-[#F0FDF4]',
    pillBorder: 'border-[#BBF7D0]',
    pillText: 'text-[#166534]',
    metricText: 'text-[#15803D]',
    iconText: 'text-[#16A34A]',
  },
  emerald: {
    dot: 'bg-[#10B981]',
    bar: 'bg-[#10B981]',
    cardBorder: 'border-[#B7EBD6]',
    hoverBorder: 'hover:border-[#34D399]',
    badgeBg: 'bg-[#D1FAE5]',
    badgeBorder: 'border-[#6EE7B7]',
    badgeText: 'text-[#065F46]',
    pillBg: 'bg-[#ECFDF5]',
    pillBorder: 'border-[#A7F3D0]',
    pillText: 'text-[#065F46]',
    metricText: 'text-[#047857]',
    iconText: 'text-[#059669]',
  },
  sage: {
    dot: 'bg-[#16A34A]',
    bar: 'bg-[#16A34A]',
    cardBorder: 'border-[#C5ECD5]',
    hoverBorder: 'hover:border-[#4ADE80]',
    badgeBg: 'bg-[#E2F8EB]',
    badgeBorder: 'border-[#86EFAC]',
    badgeText: 'text-[#14532D]',
    pillBg: 'bg-[#F2FBF5]',
    pillBorder: 'border-[#BCE8CE]',
    pillText: 'text-[#14532D]',
    metricText: 'text-[#15803D]',
    iconText: 'text-[#15803D]',
  },
  leaf: {
    dot: 'bg-[#65A30D]',
    bar: 'bg-[#84CC16]',
    cardBorder: 'border-[#D5F0B5]',
    hoverBorder: 'hover:border-[#84CC16]',
    badgeBg: 'bg-[#ECFCCB]',
    badgeBorder: 'border-[#BEF264]',
    badgeText: 'text-[#3F6212]',
    pillBg: 'bg-[#F7FEE7]',
    pillBorder: 'border-[#D9F99D]',
    pillText: 'text-[#3F6212]',
    metricText: 'text-[#4D7C0F]',
    iconText: 'text-[#65A30D]',
  },
  forest: {
    dot: 'bg-[#0D9488]',
    bar: 'bg-[#14B8A6]',
    cardBorder: 'border-[#BAEBE2]',
    hoverBorder: 'hover:border-[#2DD4BF]',
    badgeBg: 'bg-[#CCFBF1]',
    badgeBorder: 'border-[#5EEAD4]',
    badgeText: 'text-[#115E59]',
    pillBg: 'bg-[#F0FDFA]',
    pillBorder: 'border-[#99F6E4]',
    pillText: 'text-[#115E59]',
    metricText: 'text-[#0F766E]',
    iconText: 'text-[#0D9488]',
  },
};
