import { CLOUDINARY_MEDIA } from '@/lib/cloudinary';

export type ServiceId =
  | 'web-development'
  | 'business-solutions'
  | 'digital-marketing'
  | 'ai-automation';

export interface ServiceCategory {
  id: ServiceId;
  number: string;
  shortTitle: string;
  title: string;
  homeSummary: string;
  homeExamples: string[];
  pageHeadline: string;
  pageCopy: string;
  services: string[];
  benefit: string;
  ctaLabel: string;
}

export type ProjectStatus = 'Client Project' | 'Concept' | 'Demo';

export interface PortfolioProject {
  slug: string;
  name: string;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  requirement: string;
  solution: string;
  servicesDelivered: string[];
  documentedFeatures: string[];
  previewVariant: 'photo-studio' | 'jewellery-concept';
  /**
   * Drop in a verified local screenshot path (e.g. "/assets/projects/studio.png")
   * when available. Until provided, a clearly labeled interactive preview frame is shown.
   */
  screenshotSrc: string | null;
  /**
   * Add a verified live URL when published. Never fabricate unverified links.
   */
  liveUrl: string | null;
  assetNote: string;
}

export interface WhyItem {
  title: string;
  description: string;
}

export interface RouteSeo {
  title: string;
  description: string;
}

export interface TeamMemberProfile {
  name: string;
  subheading: string;
  bio: string;
  focusAreas: string;
  avatar: string;
  linkedinUrl: string;
}

export const BRAND = {
  name: 'AutomateZero',
  positioning: 'Your Digital Growth Partner.',
  tagline: 'Building Digital Experiences. Enabling Business Growth.',
  footerDescription:
    'We help businesses grow through website development, digital marketing, business solutions, and automation.',
  copyright: '© 2026 AutomateZero. All Rights Reserved.',
  email: 'automatezero11@gmail.com',
  location: 'Wanaparthy, Telangana, India',
  whatsapp: {
    display: '+91 93475 21582',
    digits: '919347521582',
  },
  socials: {
    youtube: 'https://www.youtube.com/@automatezero',
    instagram: 'https://www.instagram.com/automate_zero/',
    linkedin: 'https://www.linkedin.com/company/automatezero/',
  },
  assets: {
    horizontalLogo: '/assets/brand/logoline_transparent.webp',
    symbolLogo: '/assets/brand/symbol-logo.png',
    ogImage: '/assets/brand/og-automatezero.png',
    founderThrishal: CLOUDINARY_MEDIA.founders.thrishal,
    founderSrinivas: CLOUDINARY_MEDIA.founders.srinivas,
  },
} as const;

export const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    name: 'Dharshanoj Thrishal',
    subheading: 'Digital Marketing and SEO',
    bio: 'Focuses on digital marketing, targeted advertising, SEO optimization, and automation—helping businesses strengthen online visibility, connect with more customers, and simplify everyday workflows.',
    focusAreas:
      'Digital Marketing · Advertising · SEO Optimization · Business Automation',
    avatar: BRAND.assets.founderThrishal,
    linkedinUrl: 'https://www.linkedin.com/in/dharshanojthrishal/',
  },
  {
    name: 'Patti Srinivas',
    subheading: 'Website Design · Frontend Design · Development',
    bio: 'Handles website development, responsive design, UI design, modern frameworks, and wireframes—building clean, fast, and thoughtfully structured websites from wireframe to launch.',
    focusAreas:
      'Website Development · Responsive & UI Design · Frontend Frameworks · Wireframes',
    avatar: BRAND.assets.founderSrinivas,
    linkedinUrl: 'https://www.linkedin.com/in/pattisrinivas/',
  },
];

export function getWhatsAppDigits(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? '';
  const envDigits = raw.replace(/[^\d]/g, '');
  if (envDigits.length >= 7) {
    return envDigits;
  }
  return BRAND.whatsapp.digits;
}

export function getOptionalWhatsAppUrl(prefillMessage?: string): string {
  const digits = getWhatsAppDigits();
  const base = `https://wa.me/${digits}`;
  return prefillMessage ? `${base}?text=${encodeURIComponent(prefillMessage)}` : base;
}

export function getWhatsAppWebUrl(prefillMessage?: string): string {
  const digits = getWhatsAppDigits();
  const params = new URLSearchParams({ phone: digits });
  if (prefillMessage) {
    params.set('text', prefillMessage);
  }
  return `https://web.whatsapp.com/send?${params.toString()}`;
}

function normalizeOrigin(raw?: string): string | null {
  const trimmed = raw?.trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    return null;
  }
}

export function getConfiguredSiteUrl(): string | null {
  return (
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    normalizeOrigin(process.env.VERCEL_URL)
  );
}

export const HERO_CONTENT = {
  headline: 'We Build Digital Solutions That Move Your Business Forward.',
  supportingCopy:
    'AutomateZero helps small and local businesses grow online with affordable websites, custom applications, digital marketing, and intelligent automation, making it easier to reach customers and simplify everyday operations.',
  primaryCta: "Let's Discuss Your Project",
  secondaryCta: 'Explore Our Work',
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'web-development',
    number: '01',
    shortTitle: 'Website Development',
    title: 'Website & Application Development',
    homeSummary:
      'Create a professional digital presence with modern websites and applications designed around your business needs.',
    homeExamples: [
      'Business websites',
      'Landing pages',
      'E-commerce websites',
      'Custom web applications',
      'Website redesign',
    ],
    pageHeadline: 'Your Business Deserves a Strong Digital Presence.',
    pageCopy:
      'We design and develop modern, responsive websites and applications that help businesses present their services, showcase products, and connect with customers.',
    services: [
      'Business and corporate websites',
      'Landing pages',
      'E-commerce websites',
      'Website redesign',
      'Custom web applications',
      'Rapid Prototyping and MVPs',
    ],
    benefit:
      'A professional website helps customers understand your business, explore your offerings, and contact you whenever they need your services.',
    ctaLabel: 'Build Your Website',
  },
  {
    id: 'business-solutions',
    number: '02',
    shortTitle: 'Business Solutions',
    title: 'Business Management Solutions',
    homeSummary:
      'Make everyday business activities easier to organize with tools designed to manage customers, information, and workflows.',
    homeExamples: [
      'Admin panels and dashboards',
      'CRM systems',
      'Customer enquiry management',
      'Custom business management tools',
    ],
    pageHeadline: 'Make Your Business Easier to Manage.',
    pageCopy:
      'We develop digital tools that help businesses organize information, manage customer interactions, and simplify everyday activities.',
    services: [
      'Admin panels',
      'Business dashboards',
      'Customer Relationship Management (CRM)',
      'Enquiry and lead management systems',
      'Booking management systems',
    ],
    benefit:
      'When business information and activities are organized, it becomes easier to track work, manage customers, and make informed decisions.',
    ctaLabel: 'Improve Your Business Operations',
  },
  {
    id: 'digital-marketing',
    number: '03',
    shortTitle: 'Digital Marketing',
    title: 'Digital Marketing & Online Visibility',
    homeSummary:
      'Help your business get discovered, reach the right audience, and build stronger connections online.',
    homeExamples: [
      'Search Engine Optimization (SEO)',
      'Google Business Profile setup and optimization',
      'Google Ads management',
      'Social media management',
    ],
    pageHeadline: 'Help More Customers Discover Your Business.',
    pageCopy:
      'Having a website is only one part of building an online presence. We help businesses improve their visibility and connect with potential customers through digital marketing solutions.',
    services: [
      'Search Engine Optimization (SEO)',
      'Google Business Profile setup and optimization',
      'Google Ads management',
      'Social media management',
      'Digital marketing support',
    ],
    benefit:
      'A stronger online presence helps customers discover your business, understand what you offer, and find ways to contact you.',
    ctaLabel: 'Improve Your Online Visibility',
  },
  {
    id: 'ai-automation',
    number: '04',
    shortTitle: 'AI & Automation',
    title: 'AI Content & Business Automation',
    homeSummary:
      'Use creative AI solutions and automation to reduce repetitive work and improve everyday business processes.',
    homeExamples: [
      'AI-powered video creation',
      'Video editing',
      'WhatsApp business workflows',
      'Automated lead capture and follow-ups',
      'Business workflow automation',
    ],
    pageHeadline: 'Spend Less Time on Repetitive Work. Focus More on Your Business.',
    pageCopy:
      'We use AI-powered tools and automation workflows to support content creation and simplify repetitive business tasks.',
    services: [
      'AI-powered promotional videos',
      'Video editing',
      'WhatsApp business workflows',
      'Automated lead capture and follow-ups',
      'Business workflow automation',
      'Custom AI-assisted solutions',
    ],
    benefit:
      'Automation can reduce repetitive manual work, improve response consistency, and help businesses manage routine activities more efficiently.',
    ctaLabel: 'Explore Automation Solutions',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'sri-laxmi-photo-studio',
    name: 'Sri Laxmi Photo Studio',
    category: 'Photography & Visual Services',
    status: 'Client Project',
    shortDescription:
      'A digital presence designed to showcase photography services, display creative work, and make customer enquiries easier.',
    overview:
      'A dedicated business website focused on presenting photography offerings clearly, highlighting creative work in an organized layout, and giving prospective customers a direct route to reach out.',
    requirement:
      'Provide a clean, accessible online showcase where visitors can understand available photography services, view creative work, and enquire without friction.',
    solution:
      'Structured the experience around visual clarity, straightforward service presentation, mobile-friendly browsing, and prominent enquiry paths tailored to photography bookings.',
    servicesDelivered: ['Website & Application Development'],
    documentedFeatures: [
      'Business website structure focused on photography services',
      'Organized creative work showcase layout',
      'Clear customer enquiry pathways',
      'Responsive layout across mobile and desktop screens',
    ],
    previewVariant: 'photo-studio',
    screenshotSrc: CLOUDINARY_MEDIA.projects.photoStudio,
    liveUrl: null,
    assetNote:
      'Interactive concept layout preview shown. Verified project screenshots and live link can be added directly to the project record when ready.',
  },
  {
    slug: 'jewellery-website-concept',
    name: 'Jewellery Website Concept',
    category: 'Jewellery Showcase Concept',
    status: 'Concept',
    shortDescription:
      'A modern website concept designed to present jewellery collections through an attractive and organized digital experience.',
    overview:
      'An in-house AutomateZero website concept demonstrating how jewellery brands and retail stores can present curated collections with refined visual hierarchy and straightforward customer enquiries.',
    requirement:
      'Explore an inviting, easy-to-browse digital storefront structure that lets collections stand out while keeping navigation effortless on every screen size.',
    solution:
      'Designed an editorial dark-and-warm-gold showcase concept with structured category browsing, clear product presentation, and accessible business enquiry prompts.',
    servicesDelivered: ['Website & Application Development'],
    documentedFeatures: [
      'Collection-focused product showcase layout',
      'Category-based browsing structure',
      'Responsive design across devices',
      'Business information and customer enquiry presentation',
    ],
    previewVariant: 'jewellery-concept',
    screenshotSrc: CLOUDINARY_MEDIA.projects.jewelleryConcept,
    liveUrl: null,
    assetNote:
      'Concept demonstration created by AutomateZero (not a commissioned client project). Interactive preview frame shown; live demo URL can be attached when hosted.',
  },
];

export const WHY_AUTOMATEZERO: WhyItem[] = [
  {
    title: 'Solutions Built Around Your Needs',
    description: 'We understand your requirements before recommending a solution.',
  },
  {
    title: 'Practical and Budget-Conscious Planning',
    description:
      'We focus on delivering useful solutions that make sense for your business and budget.',
  },
  {
    title: 'Technology With a Purpose',
    description: 'We use modern tools and technology to solve real business challenges.',
  },
  {
    title: 'Clear Communication & Support',
    description:
      'We keep you informed and can discuss ongoing support and improvements based on your requirements.',
  },
];

export const ABOUT_CONTENT = {
  title: 'More Than a Service Provider. A Partner in Your Growth.',
  introParagraphs: [
    'AutomateZero is a digital solutions brand focused on helping businesses make better use of technology.',
    'We bring together website development, digital marketing, business solutions, and automation to help businesses strengthen their digital presence and improve everyday operations.',
    'We believe technology should make business easier, not more complicated.',
  ],
  mission:
    'To make practical digital solutions accessible to businesses and help them grow through technology, creativity, and innovation.',
  vision:
    'To become a trusted digital growth partner for businesses by delivering meaningful solutions that create long-term value.',
  beliefs: [
    'Every business deserves a professional digital presence.',
    'Technology should solve real problems.',
    "Good solutions begin with understanding people's needs.",
    'Transparency and communication build lasting partnerships.',
    'Growth comes from continuous improvement.',
  ],
  closingCta: "Let's Work Together",
} as const;

export const ROUTE_SEO: Record<string, RouteSeo> = {
  '/': {
    title: 'AutomateZero | Website Development, Digital Marketing & Automation',
    description:
      'AutomateZero helps small and local businesses grow online with affordable websites, custom applications, digital marketing, and intelligent automation, making it easier to reach customers and simplify everyday operations.',
  },
  '/work': {
    title: 'Our Projects & Website Portfolio | AutomateZero',
    description:
      'Explore selected projects, website concepts, and digital experiences created by AutomateZero.',
  },
};
