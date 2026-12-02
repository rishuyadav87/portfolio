import type { AccentVariant } from '../styles/accents';

export type SectionId =
  | 'home'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface DetailRow {
  label: string;
  value: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  tags: string[];
  metrics: ProjectMetric[];
  codeUrl: string;
  liveUrl: string;
  accentVariant: AccentVariant;
}

export interface ExperienceButton {
  label: string;
  url: string;
  variant: 'primary' | 'secondary';
  tooltipWhenMissing?: string;
}

export interface ExperienceItem {
  number: string;
  title: string;
  roleChips: string[];
  description: string;
  highlights?: string;
  buttons: ExperienceButton[];
  accentVariant: AccentVariant;
}

export interface SkillCategory {
  title: string;
  accentVariant: AccentVariant;
  items: string[];
  fullWidth?: boolean;
}

export interface HighlightCredential {
  title: string;
  detail: string;
  accentVariant: AccentVariant;
}

export interface ContactCardItem {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  accentVariant: AccentVariant;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const PORTFOLIO_DATA = {
  brand: {
    initial: 'R',
    name: 'Rishu Raj',
  },
  home: {
    eyebrow: "HELLO, I'M",
    name: 'Rishu Raj',
    role: 'Full-stack web developer',
    coreStack: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
    resumeUrl: '/Rishu_Raj_Resume_Interactive.pdf',
    resumeAvailable: true,
    socialLinks: [
      {
        label: 'GitHub',
        href: 'https://github.com/rishuyadav87',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rishu-raj-5b94a9395',
      },
    ],
    detailsCard: [
      {
        label: 'Based in',
        value: 'Patna, Bihar, India',
      },
      {
        label: 'Studying',
        value: 'B.Tech Biotechnology, NIT Durgapur (graduating 2029)',
      },
      {
        label: 'Involved in',
        value: 'Entrepreneurship Development Cell (EDC), Prakriti Club',
      },
      {
        label: 'Availability',
        value: 'Open to remote work',
      },
    ] satisfies DetailRow[],
    stats: [
      { value: '2', label: 'live web apps' },
      { value: 'GSSoC', label: 'open source' },
    ],
  },
  projects: {
    heading: 'Projects',
    hint: 'Tap Code or Live to open',
    items: [
      {
        number: '01',
        badge: 'BUILT SOLO',
        title: 'Juncture',
        subtitle: 'Creator × brand marketplace',
        tags: ['Next.js 14', 'TypeScript', 'Supabase', 'Tailwind'],
        metrics: [
          { value: '21', label: 'DB migrations' },
          { value: '3', label: 'user roles' },
          { value: 'RLS', label: 'secured in DB' },
        ],
        codeUrl: 'https://github.com/rishuyadav87/promify',
        liveUrl: 'https://www.juncture.co.in/',
        accentVariant: 'mint',
      },
      {
        number: '02',
        badge: 'SIH 2026 · COLLEGE WINNER',
        title: 'AYUSH-SETU',
        subtitle: 'Skill-to-job matching portal',
        tags: ['React', 'Express', 'FastAPI', 'PostgreSQL'],
        metrics: [
          { value: '3', label: 'services' },
          { value: 'AI', label: 'job matching' },
          { value: '1 cmd', label: 'Docker up' },
        ],
        codeUrl: 'https://github.com/rishuyadav87/ayushsetu',
        liveUrl: 'https://client-five-zeta-32.vercel.app/',
        accentVariant: 'sage',
      },
    ] satisfies ProjectItem[],
    buildingStrip: {
      title: 'College ERP',
      detail: 'In progress · React, Node.js, PostgreSQL',
      badge: 'BUILDING',
    },
  },
  experience: {
    heading: 'Experience',
    hint: 'Campus roles & visual work',
    items: [
      {
        number: '01',
        title: 'Entrepreneurship Development Cell (EDC), NIT Durgapur',
        roleChips: ['Graphic designer', 'Web development'],
        description:
          "Designs posters and campaign visuals for club events and contributes to web development at NIT Durgapur's student-run entrepreneurship cell.",
        highlights:
          "Club focus: Cultivates campus startup culture and innovation through E-Summit (Eastern India's flagship entrepreneurship fest), startup expos, pitchfests, expert talks, and its Consultancy, Web Development, and Media wings.",
        buttons: [
          {
            label: 'Visit EDC',
            url: 'https://edcnitd.co.in/',
            variant: 'secondary',
          },
          {
            label: 'See my designs',
            // TODO: Add portfolio/Drive URL showcasing the NEET paper-leak crisis poster & GATE 2026 visuals
            url: '',
            variant: 'primary',
            tooltipWhenMissing: 'Coming soon',
          },
        ] as ExperienceButton[],
        accentVariant: 'mint',
      },
      {
        number: '02',
        title: 'Prakriti Club, NIT Durgapur',
        roleChips: ['Member'],
        description:
          "Member of NIT Durgapur's official environmental club (under USEA), supporting campus sustainability drives, tree-plantation initiatives, and eco-awareness campaigns.",
        highlights:
          'Club focus: Green engineering projects (composting, aquaponics), rural outreach, Earth Hour, and Shrishti — the club’s techno-environmental journal.',
        buttons: [
          {
            label: 'Visit Prakriti Club',
            url: 'https://www.prakritinitdgp.co.in/',
            variant: 'primary',
          },
        ] as ExperienceButton[],
        accentVariant: 'emerald',
      },
    ] satisfies ExperienceItem[],
  },
  skills: {
    heading: 'Skills',
    categories: [
      {
        title: 'Front end',
        accentVariant: 'mint',
        items: [
          'React',
          'Next.js',
          'TypeScript',
          'JavaScript',
          'Tailwind',
          'Vite',
          'HTML/CSS',
        ],
      },
      {
        title: 'Back end',
        accentVariant: 'emerald',
        items: [
          'Node.js',
          'Express',
          'REST',
          'Prisma',
          'PostgreSQL',
          'Supabase',
          'FastAPI',
        ],
      },
      {
        title: 'Security & auth',
        accentVariant: 'leaf',
        items: ['JWT', 'RBAC', 'OAuth 2.0', 'Row-level security', 'Zod'],
      },
      {
        title: 'Tools',
        accentVariant: 'forest',
        items: ['Git', 'Docker', 'Vercel', 'Jest', 'Sentry', 'Resend'],
      },
      {
        title: 'Design',
        accentVariant: 'sage',
        fullWidth: true,
        items: [
          'Canva',
          'Poster design',
          'Carousel design',
          'Visual storytelling',
        ],
      },
    ] satisfies SkillCategory[],
    highlights: [
      {
        title: 'SIH 2026',
        detail: 'College winner · going forward',
        accentVariant: 'leaf',
      },
      {
        title: 'GSSoC',
        detail: 'Open source · Fyzenor (C++)',
        accentVariant: 'emerald',
      },
      {
        title: 'NIT Durgapur',
        detail: 'B.Tech Biotechnology · 2029',
        accentVariant: 'mint',
      },
      {
        title: 'EDC',
        detail: 'Designer and web developer',
        accentVariant: 'sage',
      },
    ] satisfies HighlightCredential[],
  },
  contact: {
    heading: "Let's build something.",
    subtitle: 'Tap a button — it opens right away.',
    cards: [
      {
        id: 'email',
        label: 'EMAIL',
        value: 'rishuyadav875722@gmail.com',
        href: 'mailto:rishuyadav875722@gmail.com',
        accentVariant: 'mint',
      },
      {
        id: 'phone',
        label: 'PHONE',
        value: '+91 87572 26101',
        href: 'tel:+918757226101',
        accentVariant: 'leaf',
      },
      {
        id: 'linkedin',
        label: 'LINKEDIN',
        value: 'rishu-raj-5b94a9395',
        href: 'https://www.linkedin.com/in/rishu-raj-5b94a9395',
        external: true,
        accentVariant: 'emerald',
      },
      {
        id: 'github',
        label: 'GITHUB',
        value: 'github.com/rishuyadav87',
        href: 'https://github.com/rishuyadav87',
        external: true,
        accentVariant: 'forest',
      },
    ] satisfies ContactCardItem[],
    footerPrompt:
      'Need anything else — samples, availability, a trial task? Just ask.',
    backLabel: 'Back to start',
  },
};
