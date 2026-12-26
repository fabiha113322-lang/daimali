import { ServiceItem, PortfolioItem, PricingPlan, Testimonial, FAQItem, ProcessStep, WhyChooseItem } from '../types';
import { agencyInfo, servicesData, portfolioData, pricingData, testimonialsData, faqData, whyChooseData, processSteps, aboutUsData } from './agencyData';

export interface SiteLogoConfig {
  brandName: string;
  brandDotColor: string;
  showDot: boolean;
  taglineText: string;
  showTagline: boolean;
  customLogoUrl: string;
  footerLogoUrl?: string;
  faviconUrl?: string;
  glowStyle: 'subtle' | 'medium' | 'vibrant' | 'none';
  iconVariant: 'network-orb' | 'custom-image' | 'none';
  footerIconVariant?: 'network-orb' | 'custom-image' | 'none';
  logoSize?: number;
  gap?: number;
  showCustomButton?: boolean;
  customButtonText?: string;
  customButtonUrl?: string;
  customButtonColor?: string;
  customButtonShine?: boolean;
  customButtonBorder?: boolean;
  headerLogoAlign?: 'left' | 'center' | 'right';
  footerLogoAlign?: 'left' | 'center' | 'right';
}

export interface SiteHeroConfig {
  titlePrefix: string;
  typingPhrases: string[];
  subtitle: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  showAnnouncementBadge: boolean;
  announcementText: string;
}

export interface SiteAgencyInfo {
  name: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  hours: string;
  social: {
    facebook: string;
    instagram: string;
    twitter: string;
    linkedin: string;
    youtube: string;
    github: string;
    hideAll?: boolean;
  };
  stats: Array<{ label: string; value: string }>;
}

export interface PageSectionConfig {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  badge?: string;
  ctaText?: string;
  ctaUrl?: string;
  visible: boolean;
  order: number;
}

export interface SitePageConfig {
  id: string;
  title: string;
  slug: string;
  status: 'published' | 'draft';
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  secondaryKeywords: string;
  ogImage?: string;
  customSchema?: string;
  seoScore?: number;
  noIndex: boolean;
  sections: PageSectionConfig[];
}

export interface SiteSeoConfig {
  canonicalUrl: string;
  googleSiteVerification?: string;
  defaultOgTitle: string;
  defaultOgDescription: string;
  defaultOgImage: string;
  twitterCardType: 'summary_large_image' | 'summary';
  globalNoIndex: boolean;
  globalNoFollow: boolean;
  robotsTxt: string;
  headerScripts: string;
  footerScripts: string;
  allowIndexing?: boolean;
  sitemapXml?: string;
  wordpressUrl?: string;
}

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'closed';
}

export interface NetworkWebsiteButton {
  id: string;
  title: string;
  url: string;
  description?: string;
  badge?: string;
  icon?: string;
  color?: string;
  openInNewTab?: boolean;
}

export interface NetworkWebsitesSectionConfig {
  enabled: boolean;
  badge?: string;
  title?: string;
  subtitle?: string;
  buttons: NetworkWebsiteButton[];
}

export interface SiteConfig {
  logo: SiteLogoConfig;
  hero: SiteHeroConfig;
  agency: SiteAgencyInfo;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  pricing: PricingPlan[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
  whyChooseUs: WhyChooseItem[];
  processSteps: ProcessStep[];
  aboutUs: typeof aboutUsData;
  seo: SiteSeoConfig;
  pages: SitePageConfig[];
  inquiries: InquiryItem[];
  primaryColorHex?: string;
  blogPosts?: any[];
  layout?: any;
  networkWebsites?: NetworkWebsitesSectionConfig;
}

export const DEFAULT_PAGE_SECTIONS: PageSectionConfig[] = [
  { id: 'sec-hero', name: 'Hero Banner', title: 'Accelerate Your Brand with Digital Growth', subtitle: 'Website design, branding, content & technical SEO', badge: '1.', visible: true, order: 1, ctaText: 'Get Started Today', ctaUrl: '#contact' },
  { id: 'sec-about', name: 'About Agency', title: 'Built for Growing Small Businesses', subtitle: 'Clear websites, authentic branding & technical SEO', badge: '2.', visible: true, order: 2 },
  { id: 'sec-services', name: 'Services Grid', title: 'Focused Digital Services', subtitle: 'Website design, branding, blog writing & SEO', badge: '3.', visible: true, order: 3, ctaText: 'View All Services', ctaUrl: '#services' },
  { id: 'sec-why', name: 'Why Choose Us', title: 'Why Growing Businesses Choose Netronomic Web', subtitle: 'Clean execution and transparent deliverables', badge: '4.', visible: true, order: 4 },
  { id: 'sec-process', name: 'Our Work Process', title: '6-Step Strategic Workflow', subtitle: 'From discovery to launch', badge: '5.', visible: true, order: 5 },
  { id: 'sec-portfolio', name: 'Featured Portfolio', title: 'Selected Client Work', subtitle: 'Websites, logos, posters, blog writing & SEO', badge: '6.', visible: true, order: 6 },
  { id: 'sec-pricing', name: 'Transparent Pricing', title: 'Clear Plans for Every Stage', subtitle: 'No hidden fees, full source file ownership', badge: '7.', visible: true, order: 7 },
  { id: 'sec-testimonials', name: 'Client Testimonials', title: 'What Our Clients Say', subtitle: 'Feedback from growing small businesses', badge: '8.', visible: true, order: 8 },
  { id: 'sec-faq', name: 'Frequently Asked Questions', title: 'Got Questions? We Have Answers', subtitle: 'Everything you need to know before getting started', badge: '9.', visible: true, order: 9 },
  { id: 'sec-contact', name: 'Contact Us', title: "Let's Build Something Extraordinary", subtitle: 'Fast response via inquiry form or WhatsApp', badge: '10.', visible: true, order: 10, ctaText: 'Submit Inquiry', ctaUrl: '#contact' },
];

export const DEFAULT_SITE_PAGES: SitePageConfig[] = [
  {
    id: 'page-home',
    title: 'Home Page',
    slug: '/',
    status: 'published',
    metaTitle: 'Netronomic Web | SEO, Web Development & Digital Agency',
    metaDescription: 'Built for growing small businesses—Netronomic Web provides Website Design & Development, Logo & Poster Design, Blog Writing, and Technical and On-Page SEO.',
    focusKeyword: 'Netronomic Web web design and SEO',
    secondaryKeywords: 'Netronomic Web, website design and development, logo and poster design, blog writing, technical SEO, on-page SEO',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: DEFAULT_PAGE_SECTIONS,
  },
  {
    id: 'page-about',
    title: 'About Us',
    slug: '/about',
    status: 'published',
    metaTitle: 'About Netronomic Web | Web Design, Branding & SEO Team',
    metaDescription: 'Meet Netronomic Web—specialists in Website Design & Development, Logo & Poster Design, Blog Writing, and Technical and On-Page SEO for growing small businesses.',
    focusKeyword: 'about Netronomic Web',
    secondaryKeywords: 'Netronomic Web team, small business web design, Islamabad web agency, technical SEO specialists',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: DEFAULT_PAGE_SECTIONS.filter(s => ['sec-about', 'sec-why', 'sec-testimonials'].includes(s.id)),
  },
  {
    id: 'page-services',
    title: 'Services Overview',
    slug: '/services',
    status: 'published',
    metaTitle: 'Services | Web Design, Branding, Blog Writing & SEO | Netronomic Web',
    metaDescription: 'Explore Netronomic Web services: Website Design & Development, Logo & Poster Design, Blog Writing, and SEO including On-Page Meta & Schema Setup and Speed Optimization.',
    focusKeyword: 'Netronomic Web services',
    secondaryKeywords: 'website design and development, logo and poster design, blog writing, on-page meta and schema setup, technical speed optimization, Google Business Profile setup',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: DEFAULT_PAGE_SECTIONS.filter(s => ['sec-services', 'sec-pricing', 'sec-process'].includes(s.id)),
  },
  {
    id: 'page-portfolio',
    title: 'Portfolio & Case Studies',
    slug: '/portfolio',
    status: 'published',
    metaTitle: 'Portfolio & Case Studies | Netronomic Web',
    metaDescription: 'Browse Netronomic Web case studies across responsive business websites, vector logo identities, event posters, and technical & on-page SEO campaigns.',
    focusKeyword: 'web design and branding portfolio',
    secondaryKeywords: 'SEO case studies, website portfolio, logo design portfolio, poster design, Netronomic Web work',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: DEFAULT_PAGE_SECTIONS.filter(s => ['sec-portfolio', 'sec-testimonials'].includes(s.id)),
  },
  {
    id: 'page-blog',
    title: 'Blog & Insights',
    slug: '/blog',
    status: 'published',
    metaTitle: 'Blog & SEO Insights | Netronomic Web',
    metaDescription: 'Read practical guides on technical SEO, Core Web Vitals, small business web design, branding, and content strategy from Netronomic Web.',
    focusKeyword: 'Netronomic Web blog',
    secondaryKeywords: 'technical SEO guides, Core Web Vitals, small business web design, blog writing tips, Netronomic Web',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: [],
  },
  {
    id: 'page-pricing',
    title: 'Pricing & Packages',
    slug: '/pricing',
    status: 'published',
    metaTitle: 'Transparent Pricing & Digital Packages | Netronomic Web',
    metaDescription: 'Compare transparent Netronomic Web packages for Website Design & Development, Logo & Poster Design, Blog Writing, and Technical & On-Page SEO.',
    focusKeyword: 'web design and SEO pricing',
    secondaryKeywords: 'small business web design packages, SEO pricing, logo design package, Netronomic Web plans',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: DEFAULT_PAGE_SECTIONS.filter(s => ['sec-pricing', 'sec-faq'].includes(s.id)),
  },
  {
    id: 'page-contact',
    title: 'Contact Us',
    slug: '/contact',
    status: 'published',
    metaTitle: 'Contact Netronomic Web | Get a Free Project Quote',
    metaDescription: 'Contact Netronomic Web in Sector F-5, Islamabad or online for Website Design & Development, Logo & Poster Design, Blog Writing, and SEO quotes.',
    focusKeyword: 'contact Netronomic Web',
    secondaryKeywords: 'free SEO quote, web design inquiry, WhatsApp consultation, Islamabad digital agency',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: DEFAULT_PAGE_SECTIONS.filter(s => ['sec-contact', 'sec-faq'].includes(s.id)),
  },
  {
    id: 'page-free-tools',
    title: 'Free Meta Tag Generator',
    slug: '/free-tools',
    status: 'published',
    metaTitle: 'Free Meta Tag Generator & SERP Preview | Netronomic Web',
    metaDescription: 'Create SEO-ready HTML meta titles, descriptions, canonical links, Open Graph social tags, and Twitter Cards with live Google SERP preview.',
    focusKeyword: 'free meta tag generator',
    secondaryKeywords: 'meta title generator, meta description generator, open graph tag generator, SERP preview tool, Netronomic Web',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: [],
  },
  {
    id: 'page-speed-test',
    title: 'Website Speed Test',
    slug: '/tools/website-speed-test',
    status: 'published',
    metaTitle: 'Free Website Speed Test & Core Web Vitals Analyzer | Netronomic Web',
    metaDescription: 'Measure live server TTFB, HTML payload size, HTTP compression, caching headers, and render-blocking scripts with actionable speed fixes.',
    focusKeyword: 'website speed test',
    secondaryKeywords: 'page load speed checker, TTFB analyzer, Core Web Vitals tool, Netronomic Web speed test',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: [],
  },
  {
    id: 'page-privacy',
    title: 'Privacy Policy',
    slug: '/privacy-policy',
    status: 'published',
    metaTitle: 'Privacy Policy | Netronomic Web',
    metaDescription: 'Read Netronomic Web Privacy Policy covering project inquiry confidentiality, free SEO tool usage, data protection, and deletion requests.',
    focusKeyword: 'Netronomic Web privacy policy',
    secondaryKeywords: 'privacy policy, data security, agency confidentiality',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: [],
  },
  {
    id: 'page-terms',
    title: 'Terms of Service',
    slug: '/terms',
    status: 'published',
    metaTitle: 'Terms of Service | Netronomic Web',
    metaDescription: 'Review Netronomic Web Terms of Service covering website deliverables, branding files, SEO guidelines, revision policies, and ownership.',
    focusKeyword: 'Netronomic Web terms of service',
    secondaryKeywords: 'terms of service, digital agency agreement, client deliverables',
    ogImage: 'https://netronomic.com/og-image.jpg',
    noIndex: false,
    sections: [],
  }
];

export const DEFAULT_INQUIRIES: InquiryItem[] = [
  {
    id: 'inq-1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@apextech.io',
    phone: '+1 (555) 234-5678',
    service: 'Website Design & Development',
    budget: '$500 - $1,000',
    message: 'We want to rebuild our small business website with faster mobile loading times and clean navigation.',
    createdAt: '2026-08-03 14:22',
    status: 'new',
  },
  {
    id: 'inq-2',
    name: 'Marcus Vance',
    email: 'marcus@vancemedia.com',
    phone: '+1 (555) 876-5432',
    service: 'SEO',
    budget: '$300 - $500',
    message: 'Need On-Page Meta & Schema Setup, Technical Speed Optimization, and Google Business Profile Setup for our company site.',
    createdAt: '2026-08-02 09:15',
    status: 'contacted',
  },
  {
    id: 'inq-3',
    name: 'Elena Rostova',
    email: 'elena@luxebrand.co',
    phone: '+1 (555) 345-6789',
    service: 'Logo & Poster Design',
    budget: '< $300',
    message: 'Requesting vector logos and launch promotional posters for our retail store.',
    createdAt: '2026-08-01 18:40',
    status: 'closed',
  }
];

export const DEFAULT_SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://netronomic.com/</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://netronomic.com/about</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/services</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://netronomic.com/portfolio</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/blog</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://netronomic.com/pricing</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/contact</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/free-tools</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://netronomic.com/tools/meta-title-description-generator</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/tools/website-speed-test</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://netronomic.com/privacy-policy</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://netronomic.com/terms</loc>
    <lastmod>2026-10-22</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://netronomic.com/blog/10-key-strategies-high-converting-websites-2026</loc>
    <lastmod>2026-09-24</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/blog/on-page-meta-schema-technical-seo-checklist</loc>
    <lastmod>2026-07-25</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/blog/strategic-blog-writing-speed-optimization-search-visibility</loc>
    <lastmod>2026-07-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://netronomic.com/blog/modern-brand-identity-custom-logos-vs-templates</loc>
    <lastmod>2026-07-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

export const DEFAULT_SEO_CONFIG: SiteSeoConfig = {
  canonicalUrl: 'https://netronomic.com',
  googleSiteVerification: '9gPZPSwVUz7Jjjye5NZnulP-ay_H19A3-r3r0r3hEYQ',
  defaultOgTitle: 'Netronomic Web | SEO, Web Development & Digital Agency',
  defaultOgDescription: 'Built for growing small businesses—Netronomic Web provides Website Design & Development, Logo & Poster Design, Blog Writing, and Technical and On-Page SEO.',
  defaultOgImage: 'https://netronomic.com/og-image.jpg',
  twitterCardType: 'summary_large_image',
  globalNoIndex: false,
  globalNoFollow: false,
  robotsTxt: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /dashboard\nDisallow: /cms\nDisallow: /api/\n\nSitemap: https://netronomic.com/sitemap.xml`,
  headerScripts: `<!-- Google Tag Manager / Analytics -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-NETRONOMIC"></script>`,
  footerScripts: `<!-- Custom Chat Widget Script -->\n<!-- <script src="https://chat.netronomic.com/widget.js"></script> -->`,
  allowIndexing: true,
  sitemapXml: DEFAULT_SITEMAP_XML,
};

export const DEFAULT_NETWORK_WEBSITES: NetworkWebsitesSectionConfig = {
  enabled: true,
  badge: 'Live Tools & Portals',
  title: 'Free Tools & Digital Portals',
  subtitle: 'Explore our live SEO diagnostic tools and engineering knowledge base.',
  buttons: [
    {
      id: 'portal-meta',
      title: 'Free Meta Tag Generator',
      url: '/free-tools',
      description: 'Generate Google SERP previews, canonical links, Open Graph, and Twitter Card meta tags.',
      badge: 'Free Tool',
      icon: 'sparkles',
      color: 'sky',
      openInNewTab: false,
    },
    {
      id: 'portal-speed',
      title: 'Website Speed Test',
      url: '/tools/website-speed-test',
      description: 'Measure real TTFB, compression headers, render-blocking scripts, and Core Web Vitals.',
      badge: 'Diagnostics',
      icon: 'zap',
      color: 'emerald',
      openInNewTab: false,
    },
    {
      id: 'portal-blog',
      title: 'Netronomic Web Blog',
      url: '/blog',
      description: 'Actionable technical SEO, speed optimization, and web design guides.',
      badge: 'Guides',
      icon: 'globe',
      color: 'purple',
      openInNewTab: false,
    },
  ],
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  logo: {
    brandName: 'Netronomic Web',
    brandDotColor: '#0284c7',
    showDot: false,
    taglineText: 'WEB DESIGN, BRANDING & SEO',
    showTagline: true,
    customLogoUrl: '',
    footerLogoUrl: '',
    faviconUrl: '/favicon.ico',
    glowStyle: 'subtle',
    iconVariant: 'network-orb',
    footerIconVariant: 'network-orb',
  },
  hero: {
    titlePrefix: 'Accelerate Your Brand with',
    typingPhrases: [
      'Website Design & Development',
      'Logo & Poster Design',
      'Blog Writing',
      'Technical & On-Page SEO',
      'Speed Optimization',
    ],
    subtitle: 'Custom responsive websites, logo & poster design, SEO blog writing, and technical and on-page SEO to improve search visibility for growing small businesses.',
    primaryCtaText: 'Get Started Today',
    secondaryCtaText: 'Explore Our Services',
    showAnnouncementBadge: false,
    announcementText: 'Netronomic Web — Built for Growing Small Businesses',
  },
  agency: agencyInfo,
  services: servicesData,
  portfolio: portfolioData,
  pricing: pricingData,
  testimonials: testimonialsData,
  faqs: faqData,
  whyChooseUs: whyChooseData,
  processSteps: processSteps,
  aboutUs: aboutUsData,
  seo: DEFAULT_SEO_CONFIG,
  pages: DEFAULT_SITE_PAGES,
  inquiries: DEFAULT_INQUIRIES,
  primaryColorHex: '#0284c7',
  networkWebsites: DEFAULT_NETWORK_WEBSITES,
};

export const SITE_CONFIG_STORAGE_KEY = 'netronomic_site_config_v2';

export function normalizeSiteConfigData(rawConfig: any): SiteConfig {
  const parsed = rawConfig && typeof rawConfig === 'object' ? rawConfig : {};

  const logo = { ...DEFAULT_SITE_CONFIG.logo, ...(parsed.logo || {}) };
  logo.brandName = 'Netronomic Web';
  logo.showDot = false;
  if (!logo.taglineText || /creative\s*&\s*seo|web agency/i.test(logo.taglineText)) {
    logo.taglineText = DEFAULT_SITE_CONFIG.logo.taglineText;
  }

  const agency = { ...DEFAULT_SITE_CONFIG.agency, ...(parsed.agency || {}) };
  if (!agency.email || /netronomic\s*web|metazivo|mail@netronomic\.com/i.test(agency.email) || agency.email === 'daimali2453@gmail.com') {
    agency.email = 'daimdeveloper97@gmail.com';
  }
  if (!agency.address || /office\s*402|heights|sector\s*62|chungi\s*gujjar\s*pura/i.test(agency.address)) {
    agency.address = 'Sector F-5, Islamabad, 44000, Pakistan';
  }
  agency.name = 'Netronomic Web';
  agency.stats = DEFAULT_SITE_CONFIG.agency.stats;
  if (!agency.whatsappNumber || agency.whatsappNumber === '919876543210') {
    agency.whatsappNumber = '923020487103';
  }
  if (agency.social) {
    for (const k of Object.keys(agency.social)) {
      const v = agency.social[k];
      if (!v || typeof v !== 'string' || !/^https?:\/\//i.test(v.trim()) || v.includes('netronomic') && !v.includes('netronomic.com')) {
        agency.social[k] = '';
      }
    }
  }

  // Strictly enforce active services & active portfolio categories
  const services = servicesData;
  const portfolio = Array.isArray(parsed.portfolio)
    ? parsed.portfolio.filter((item: any) => item.category !== 'app' && item.category !== 'reel')
    : portfolioData;

  const hero = {
    ...DEFAULT_SITE_CONFIG.hero,
    ...(parsed.hero || {}),
    typingPhrases: DEFAULT_SITE_CONFIG.hero.typingPhrases,
    subtitle: DEFAULT_SITE_CONFIG.hero.subtitle,
    announcementText: DEFAULT_SITE_CONFIG.hero.announcementText,
  };

  let networkWebsites = parsed.networkWebsites || DEFAULT_NETWORK_WEBSITES;
  if (
    Array.isArray(networkWebsites?.buttons) &&
    networkWebsites.buttons.some((b: any) => /ai\.netronomic\.com|shop\.netronomic\.com/i.test(b.url || ''))
  ) {
    networkWebsites = DEFAULT_NETWORK_WEBSITES;
  } else if (Array.isArray(networkWebsites?.buttons)) {
    networkWebsites = {
      ...DEFAULT_NETWORK_WEBSITES,
      ...networkWebsites,
      buttons: networkWebsites.buttons.map((b: any) =>
        b.id === 'portal-blog'
          ? { ...b, title: 'Netronomic Web Blog' }
          : b
      ),
    };
  }

  const storedPages = Array.isArray(parsed.pages) ? parsed.pages : [];
  const pages: SitePageConfig[] = DEFAULT_SITE_PAGES.map((defaultPage) => {
    const existing = storedPages.find((p: any) => p.slug === defaultPage.slug || p.id === defaultPage.id);
    if (!existing) return defaultPage;
    return {
      ...defaultPage,
      ...existing,
      metaTitle: defaultPage.metaTitle,
      metaDescription: defaultPage.metaDescription,
      secondaryKeywords: defaultPage.secondaryKeywords,
      ogImage: existing.ogImage && existing.ogImage !== '/og-image.png' ? existing.ogImage : defaultPage.ogImage,
      customSchema: undefined,
    };
  });

  return {
    ...DEFAULT_SITE_CONFIG,
    ...parsed,
    logo,
    hero,
    agency,
    services,
    portfolio: portfolio.length > 0 ? portfolio : portfolioData,
    pricing: pricingData,
    testimonials: testimonialsData,
    faqs: faqData,
    aboutUs: aboutUsData,
    networkWebsites,
    seo: DEFAULT_SEO_CONFIG,
    pages,
    inquiries: parsed.inquiries || DEFAULT_INQUIRIES,
  };
}

export function getStoredSiteConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(SITE_CONFIG_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(DEFAULT_SITE_CONFIG));
      return DEFAULT_SITE_CONFIG;
    }
    return normalizeSiteConfigData(JSON.parse(raw));
  } catch (err) {
    console.error('Error loading site config:', err);
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfigToStorage(config: SiteConfig): void {
  try {
    localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Error saving site config:', err);
  }
}
