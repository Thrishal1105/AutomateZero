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

export type ProjectStatus = 'Live Project' | 'Client Project' | 'Showcase' | 'Concept' | 'Demo';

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
  highlightFeatures?: string[];
  homeTags?: string[];
  introCopy?: string;
  desktopFullSrc?: string | null;
  desktopFullSize?: { width: number; height: number };
  mobileFullSrc?: string | null;
  mobileFullSize?: { width: number; height: number };
  creativeChallenges?: { title: string; description: string }[];
  outcome?: string;
  previewVariant?: 'photo-studio' | 'jewellery-concept';
  /**
   * Verified local screenshot path or Cloudinary URL for desktop preview.
   * When null, an interactive fallback preview frame is rendered.
   */
  screenshotSrc: string | null;
  /**
   * Optional verified local screenshot path or Cloudinary URL for mobile preview toggle.
   */
  mobileScreenshotSrc?: string | null;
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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
  location: 'Hyderabad',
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
      'Help customers discover your services, browse products and contact you easily.',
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
      'Manage content, bookings and enquiries from one place.',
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
      'Help customers find your business through search, Google Maps and relevant campaigns.',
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
      'Save time on repeated tasks and make customer follow-ups more consistent.',
    ctaLabel: 'Explore Automation Solutions',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'auren-interiors',
    name: 'AUREN Interiors',
    category: '3D Interior Design Website',
    status: 'Concept',
    shortDescription:
      'An immersive interior design showroom that lets visitors explore designed rooms through a continuous, scroll-driven 3D walkthrough.',
    introCopy:
      'An immersive 3D interior design showroom concept with continuous scroll-driven room exploration, glass-effect navigation and a consultation form demonstration.',
    overview:
      'An immersive interior design showroom that lets visitors explore beautifully designed rooms through a continuous, scroll-driven 3D walkthrough.',
    requirement:
      'Create a realistic showroom experience with continuous camera movement, natural lighting, refined materials and readable content across desktop and mobile devices.',
    solution:
      'Designed a cinematic digital showroom concept featuring 14 sections, interactive room exploration, glass-effect navigation and a consultation form demonstration.',
    creativeChallenges: [
      {
        title: 'Continuous camera movement',
        description:
          'Guide visitors smoothly through designed showroom spaces with natural lighting, refined materials and balanced pacing.',
      },
      {
        title: 'Readable content',
        description:
          'Keep room details, headings and glass-effect navigation clear and legible against changing interior scenes.',
      },
      {
        title: 'Desktop & mobile consistency',
        description:
          'Preserve a cohesive showroom experience and accessible consultation flow across both desktop and mobile devices.',
      },
    ],
    outcome:
      'A cinematic digital showroom featuring 14 sections, interactive room exploration, glass-effect navigation and a consultation form demonstration. The experience helps visitors visualize interior design ideas before contacting a studio.',
    servicesDelivered: ['Website & Application Development'],
    highlightFeatures: ['3D Walkthrough', '14 Sections', 'Consultation Demo'],
    homeTags: ['Premium 3D Website'],
    documentedFeatures: [
      'Continuous scroll-driven 3D showroom walkthrough',
      '14 curated sections with interactive room exploration',
      'Glass-effect navigation bar and readable overlay typography',
      'Consultation form demonstration across desktop and mobile devices',
    ],
    screenshotSrc: '/assets/projects/auren-desktop.webp',
    desktopFullSrc: '/assets/projects/auren-desktop-preview.webp',
    desktopFullSize: { width: 1280, height: 860 },
    mobileFullSrc: '/assets/projects/auren-mobile-preview.webp',
    mobileFullSize: { width: 585, height: 1260 },
    liveUrl: 'https://aureninteriors.vercel.app/',
    assetNote:
      'Static desktop and mobile preview captures from the AUREN Interiors showcase concept website.',
  },
  {
    slug: 'forge-01-fitness',
    name: 'FORGE 01 Fitness',
    category: 'Premium 3D Website',
    status: 'Showcase',
    shortDescription:
      'An immersive 3D fitness website showcasing premium gym spaces, detailed training equipment and a scroll-driven virtual walkthrough.',
    introCopy:
      'An immersive 3D fitness website showcasing premium gym spaces, detailed training equipment and a scroll-driven virtual walkthrough.',
    overview:
      'FORGE 01 Fitness showcases how a premium gym can present its training facilities, equipment and membership enquiry experience through an interactive virtual tour.',
    requirement:
      'Create believable equipment, materials, lighting and connected training spaces with smooth cinematic camera movement and responsive performance across desktop and mobile.',
    solution:
      'Designed an immersive 3D fitness website featuring connected training halls, interactive equipment exploration, gym timings, location and a trial enquiry form demonstration.',
    creativeChallenges: [
      {
        title: 'Realistic gym environment',
        description:
          'Create believable equipment, materials, lighting and connected training spaces that capture the atmosphere of a premium gym.',
      },
      {
        title: 'Cinematic camera movement',
        description:
          'Guide visitors smoothly through training zones with detailed equipment close-ups and readable content.',
      },
      {
        title: 'Desktop & mobile experience',
        description:
          'Balance immersive 3D visuals with responsive layouts, scrolling performance and an accessible trial enquiry flow.',
      },
    ],
    outcome:
      'An immersive fitness website showcasing connected training halls, interactive equipment exploration, gym timings, location and a trial enquiry form demonstration.',
    servicesDelivered: ['Website & Application Development'],
    highlightFeatures: ['3D Walkthrough', 'Equipment Exploration', 'Trial Enquiry'],
    homeTags: ['3D Website', 'Fitness'],
    documentedFeatures: [
      'Connected 3D training halls with scroll-driven virtual walkthrough',
      'Interactive equipment exploration with realistic materials and lighting',
      'Gym timings, location details and responsive mobile layout',
      'Trial enquiry form demonstration',
    ],
    screenshotSrc: '/assets/projects/forge01-desktop.webp',
    desktopFullSrc: '/assets/projects/forge01-desktop-preview.webp',
    desktopFullSize: { width: 1280, height: 860 },
    mobileFullSrc: '/assets/projects/forge01-mobile-preview.webp',
    mobileFullSize: { width: 585, height: 1260 },
    liveUrl: 'https://forge01fitness.vercel.app/',
    assetNote:
      'Static desktop and mobile preview captures from the deployed FORGE 01 Fitness website.',
  },
  {
    slug: 'vastraa',
    name: 'Vastraa',
    category: 'Fashion E-commerce',
    status: 'Live Project',
    shortDescription:
      'A modern clothing storefront with organised product collections, interactive browsing and shopping features.',
    introCopy:
      'A modern fashion storefront bringing together organized clothing collections, product discovery, latest offers and a responsive shopping bag experience.',
    overview:
      'Vastraa needed an approachable online clothing storefront where shoppers can browse organized collections, explore featured offers and discounts, search for pieces quickly and manage selections in a shopping bag across desktop and mobile.',
    requirement:
      'Build an inviting online clothing storefront where customers can browse collections by category, explore latest offers and discounts, search products, and add items to a shopping bag smoothly across desktop and mobile.',
    solution:
      'Designed an editorial fashion storefront structured around category discovery, dedicated offer and sale sections, interactive product browsing, and a responsive shopping bag experience.',
    creativeChallenges: [
      {
        title: 'Curated collections',
        description:
          'Structure apparel categories, featured highlights and seasonal sections so visitors can scan collections cleanly without visual clutter.',
      },
      {
        title: 'Easy product discovery',
        description:
          'Make latest offers, sale picks, category filters and product search immediately accessible so shoppers find relevant styles with fewer steps.',
      },
      {
        title: 'Smooth shopping bag experience',
        description:
          'Keep product selection and shopping bag access consistent and effortless across both desktop browsing and smaller mobile screens.',
      },
    ],
    outcome:
      'A live, responsive fashion storefront featuring organized collections, category browsing, search, dedicated offer and sale sections and an accessible shopping bag experience.',
    servicesDelivered: ['Website & Application Development'],
    highlightFeatures: ['Product Catalogue', 'Shopping Bag', 'Offers'],
    homeTags: ['E-commerce', 'Website'],
    documentedFeatures: [
      'Organised product catalogue with category browsing and search',
      'Interactive shopping bag experience for browsing and selecting apparel',
      'Dedicated Latest Offers, Sale, and discount sections',
      'Responsive storefront layout across desktop and mobile screens',
    ],
    screenshotSrc: '/assets/projects/vastraa-desktop.webp',
    desktopFullSrc: '/assets/projects/vastraa-desktop-preview.webp',
    desktopFullSize: { width: 1280, height: 860 },
    mobileFullSrc: '/assets/projects/vastraa-mobile-preview.webp',
    mobileFullSize: { width: 585, height: 1260 },
    liveUrl: 'https://vastraain.vercel.app/',
    assetNote:
      'Live storefront preview captured from the deployed Vastraa website.',
  },
  {
    slug: 'chithrika-digital-studio',
    name: 'Chithrika Digital Studio',
    category: 'Photography & Visual Services',
    status: 'Live Project',
    shortDescription:
      'A dynamic photography website showcasing studio services, galleries and customer enquiries, with a custom admin panel for managing photos and content.',
    introCopy:
      'A digital home for photography services, curated galleries, session bookings and direct enquiries, paired with a custom admin panel for managing site content.',
    overview:
      'Chithrika Digital Studio needed a clear, photography-led website to present its services and curated galleries online while making session booking and direct enquiries straightforward. Alongside the public showcase, we built a custom admin panel so the studio can update galleries and website content directly without manual edits.',
    requirement:
      'Create a polished digital showcase where prospective clients can browse photography services, explore portfolio frames, book sessions, and enquire directly, while enabling the studio to manage photos and site content easily.',
    solution:
      'Built an editorial responsive website with dedicated service, gallery, booking, and contact flows alongside WhatsApp enquiry access and a custom admin panel tailored to ongoing photo and content updates.',
    creativeChallenges: [
      {
        title: 'Visual storytelling',
        description:
          'Design a calm, photography-led layout that lets wedding stories, portraits and curated galleries take center stage without distracting visitors.',
      },
      {
        title: 'Easy content management',
        description:
          'Provide a custom admin panel so the studio can upload, organize and update gallery photos and page content without editing code.',
      },
      {
        title: 'From browsing to enquiry',
        description:
          'Keep session booking and direct WhatsApp enquiry paths clear and easy to reach across both desktop and mobile screens.',
      },
    ],
    outcome:
      'A live, responsive photography website combining curated galleries, service pages, session booking, direct WhatsApp enquiries and a custom admin panel for ongoing gallery and content management.',
    servicesDelivered: [
      'Website & Application Development',
      'Business Management Solutions',
    ],
    highlightFeatures: [
      'Photography Portfolio',
      'Admin Panel',
      'WhatsApp Enquiries',
    ],
    homeTags: ['Website', 'Admin Panel'],
    documentedFeatures: [
      'Photography portfolio showcasing studio services and curated image galleries',
      'Custom admin panel for managing photos and website content',
      'Session booking and direct WhatsApp enquiry workflows',
      'Responsive editorial layout across desktop and mobile devices',
    ],
    screenshotSrc: '/assets/projects/chithrika-desktop.webp',
    desktopFullSrc: '/assets/projects/chithrika-desktop-preview.webp',
    desktopFullSize: { width: 1280, height: 860 },
    mobileFullSrc: '/assets/projects/chithrika-mobile-preview.webp',
    mobileFullSize: { width: 585, height: 1260 },
    liveUrl: 'https://chithrika-digital-studio.pattisrinivas132.workers.dev/',
    assetNote:
      'Live website preview captured from the deployed Chithrika Digital Studio production build.',
  },
];

export const WHY_AUTOMATEZERO: WhyItem[] = [
  {
    title: 'Solutions Built Around Your Needs',
    description:
      'We understand your business goals and recommend only the features you need.',
  },
  {
    title: 'Practical and Budget-Conscious Planning',
    description:
      'We plan around your budget, with clear scope and room to grow.',
  },
  {
    title: 'Technology With a Purpose',
    description:
      'We build tools that simplify enquiries, content updates, and daily operations.',
  },
  {
    title: 'Clear Communication & Support',
    description:
      'We explain progress clearly and discuss maintenance and support based on your needs.',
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

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'services',
    question: 'What services do you offer?',
    answer:
      'We offer website and app development, business solutions, digital marketing, and AI automation.',
  },
  {
    id: 'process',
    question: 'How does the project process work?',
    answer:
      'We discuss your requirements, plan the project, design, develop, test, and launch it.',
  },
  {
    id: 'technologies',
    question: 'What technologies do you use?',
    answer:
      'We use modern, reliable technologies based on your project requirements.',
  },
  {
    id: 'timeline',
    question: 'How long does it take to complete a project?',
    answer:
      "It depends on the project's size and features. We share an estimated timeline before starting.",
  },
  {
    id: 'support',
    question: 'Do you provide support after launch?',
    answer:
      'Yes. We offer maintenance, updates, and ongoing support based on your needs.',
  },
  {
    id: 'pricing',
    question: 'How does pricing work?',
    answer:
      'Pricing depends on your requirements and project scope. We provide a clear quotation before starting.',
  },
  {
    id: 'ownership',
    question: 'Will I own my website after completion?',
    answer:
      'Ownership and access are agreed upon before development. We aim to give you control over your website and digital assets.',
  },
];

export const ROUTE_SEO: Record<string, RouteSeo> = {
  '/': {
    title: 'AutomateZero – Digital Solutions for Businesses',
    description:
      'AutomateZero helps small and local businesses grow online with affordable websites, custom applications, digital marketing, and intelligent automation, making it easier to reach customers and simplify everyday operations.',
  },
  '/work': {
    title: 'Our Projects & Website Portfolio | AutomateZero',
    description:
      'Explore selected projects, website concepts, and digital experiences created by AutomateZero.',
  },
};
