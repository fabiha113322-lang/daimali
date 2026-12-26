import {
  ServiceItem,
  ProcessStep,
  WhyChooseItem,
  PortfolioItem,
  PricingPlan,
  Testimonial,
  FAQItem,
} from '../types';

export const agencyInfo = {
  name: 'Netronomic Web',
  tagline: 'Website Design, Branding, Blog Writing & SEO for Growing Small Businesses',
  phone: '+92 302 0487103',
  whatsappNumber: '923020487103',
  email: 'daimdeveloper97@gmail.com',
  address: 'Harbanspura Rd, opposite Great Event Marque, Lahore, Pakistan',
  hours: 'Mon - Sat: 9:00 AM - 7:00 PM PKT',
  social: {
    facebook: '',
    instagram: '',
    twitter: '',
    linkedin: '',
    youtube: '',
    github: '',
  },
  stats: [
    { label: 'Core Specializations', value: '4' },
    { label: 'Typical Launch Time', value: '5-7 Days' },
    { label: 'Mobile-First Builds', value: '100%' },
    { label: 'Direct Communication', value: 'Dedicated' },
  ],
};

// Active Services: Strictly the 4 core offerings
export const servicesData: ServiceItem[] = [
  {
    id: 'website-design',
    title: 'Website Design & Development',
    shortDesc: 'Fast, mobile-first websites engineered for clean user journeys, solid technical foundations, and higher conversions.',
    fullDesc: 'We build responsive, custom websites tailored for growing small businesses. From focused landing pages to multi-page business portals, our development process prioritizes fast mobile performance, clear navigation, and clean semantic markup.',
    iconName: 'Globe',
    category: 'development',
    features: [
      'Mobile-First Responsive Architecture',
      'Clean React & WordPress Builds',
      'On-Page Meta & Schema Setup',
      'Technical Speed Optimization',
      'Contact Forms & Analytics Wiring',
    ],
    startingPrice: '$299',
    deliveryTime: '5-7 Days',
    badge: 'Most Popular',
  },
  {
    id: 'logo-design',
    title: 'Logo & Poster Design',
    shortDesc: 'Memorable vector logos, brand marks, and promotional posters crafted to give your business a distinct visual identity.',
    fullDesc: 'Your visual identity sets the first impression across web and print. We design scalable vector logos, promotional posters, and social banners delivered in print-ready and web-ready formats.',
    iconName: 'Palette',
    category: 'design',
    features: [
      '3 to 5 Original Logo Concepts',
      'Promotional Posters & Social Banners',
      'Full Vector Files (SVG, AI, EPS, PNG, PDF)',
      'Color Palette & Typography Guide',
      'Unlimited Revisions During Review',
    ],
    startingPrice: '$79',
    deliveryTime: '2-3 Days',
  },
  {
    id: 'blog-writing',
    title: 'Blog Writing',
    shortDesc: 'Search-focused, reader-friendly blog articles structured with clear headings, real research, and clean metadata.',
    fullDesc: 'Human-written articles backed by topic and keyword research. Every piece is structured with semantic H1-H3 headings, concise meta titles and descriptions, and natural internal linking to support your organic growth.',
    iconName: 'FileText',
    category: 'marketing',
    features: [
      'Search Intent & Topic Research',
      'Original Human-Written Copy',
      'Structured H2/H3 & Internal Links',
      'Custom Meta Title & Description Included',
      'Formatted Ready for Publishing',
    ],
    startingPrice: '$29',
    deliveryTime: '1-2 Days',
  },
  {
    id: 'seo-services',
    title: 'SEO',
    shortDesc: 'Technical and on-page SEO to improve search visibility, site speed, structured data, and local business discovery.',
    fullDesc: 'Our practical SEO service focuses on technical and on-page SEO to improve search visibility without risky shortcuts. Every engagement covers On-Page Meta & Schema Setup, Technical Speed Optimization, and Google Business Profile Setup.',
    iconName: 'TrendingUp',
    category: 'marketing',
    features: [
      'On-Page Meta & Schema Setup',
      'Technical Speed Optimization',
      'Google Business Profile Setup',
      'Keyword & Content Gap Mapping',
      'Search Console & Sitemap Audit',
    ],
    startingPrice: '$199',
    deliveryTime: 'Monthly or One-Time',
    badge: 'Growth Focus',
  },
];

export const QUOTE_SERVICE_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'Website Design & Development', label: 'Website Design & Development ($299+)' },
  { value: 'Logo & Poster Design', label: 'Logo & Poster Design ($79+)' },
  { value: 'Blog Writing', label: 'Blog Writing ($29+)' },
  { value: 'SEO', label: 'SEO — Full Package ($199+)' },
  { value: 'On-Page Meta & Schema Setup', label: 'SEO — On-Page Meta & Schema Setup' },
  { value: 'Technical Speed Optimization', label: 'SEO — Technical Speed Optimization' },
  { value: 'Google Business Profile Setup', label: 'SEO — Google Business Profile Setup' },
];

// About Us
export const aboutUsData = {
  whoWeAre: {
    title: 'Who We Are',
    subtitle: 'Built for Growing Small Businesses',
    desc: 'Netronomic Web is a focused digital studio helping small businesses establish a clear, reliable presence online through Website Design & Development, Logo & Poster Design, Blog Writing, and SEO.',
    bullets: [
      'Focused specialists in web engineering, visual branding, content, and SEO',
      'Built for growing small businesses that want honest timelines and clean execution',
      'Practical technical and on-page SEO to improve search visibility sustainably',
    ],
  },
  mission: {
    title: 'Our Mission',
    subtitle: 'Clear Digital Foundations Without Bloat',
    desc: 'To deliver fast websites, memorable logos and posters, helpful blog content, and solid technical SEO with transparent pricing and direct collaboration.',
    icon: 'Target',
  },
  vision: {
    title: 'Our Vision',
    subtitle: 'Dependable Long-Term Digital Partnerships',
    desc: 'To be the trusted partner for small and growing businesses seeking maintainable code, authentic design, and measurable improvements in search visibility.',
    icon: 'Eye',
  },
};

// Why Choose Us (5 items)
export const whyChooseData: WhyChooseItem[] = [
  {
    id: 'team',
    title: 'Focused Craftsmanship',
    description: 'Every website, logo, article, and SEO audit is handled directly with attention to structure, clarity, and speed.',
    icon: 'Users',
    highlight: 'Direct Execution',
  },
  {
    id: 'speed',
    title: 'Predictable Turnaround',
    description: 'Fast mobile-first builds with a typical 5-7 day delivery window for standard websites and clear milestones throughout.',
    icon: 'Zap',
    highlight: '5-7 Day Standard Build',
  },
  {
    id: 'pricing',
    title: 'Transparent Pricing',
    description: 'Clear package pricing and scope definitions upfront with zero hidden add-ons or lock-in contracts.',
    icon: 'DollarSign',
    highlight: 'No Hidden Fees',
  },
  {
    id: 'quality',
    title: 'Clean Code & Assets',
    description: 'Semantic HTML, verified JSON-LD schema, scalable SVG/vector brand files, and well-researched content.',
    icon: 'Award',
    highlight: 'QA Verified',
  },
  {
    id: 'support',
    title: 'Responsive Support',
    description: 'Direct communication via WhatsApp and email plus post-launch assistance when you need updates.',
    icon: 'Headphones',
    highlight: 'Direct Access',
  },
];

// Our Process (6 steps)
export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discuss',
    desc: 'We review your business goals, target audience, and active priorities across web, branding, content, or SEO.',
    details: ['Requirements Gathering', 'Audience Clarity', 'Clear Scope Alignment'],
    icon: 'MessageSquare',
  },
  {
    number: '02',
    title: 'Plan',
    desc: 'We map out the sitemap, page structure, design direction, and delivery milestones before writing a line of code.',
    details: ['Sitemap & Page Flow', 'Keyword & Content Outline', 'Milestone Schedule'],
    icon: 'Compass',
  },
  {
    number: '03',
    title: 'Design',
    desc: 'We craft clean responsive layouts, logos, and promotional posters aligned with your brand tone and visual hierarchy.',
    details: ['Brand Colors & Typography', 'Responsive Layout Concepts', 'Review Iterations'],
    icon: 'Palette',
  },
  {
    number: '04',
    title: 'Develop',
    desc: 'We turn approved layouts into fast, mobile-first code with clean metadata, schema markup, and optimized assets.',
    details: ['Clean Modular Code', 'On-Page Meta & Schema', 'Asset Optimization'],
    icon: 'Code',
  },
  {
    number: '05',
    title: 'Review',
    desc: 'We test mobile responsiveness, page speed, headings, links, and readability before going live.',
    details: ['Speed & Vitals Check', 'On-Page SEO Verification', 'Final Client Approval'],
    icon: 'CheckCircle',
  },
  {
    number: '06',
    title: 'Deliver',
    desc: 'We launch your site or assets cleanly, hand over complete files, and provide post-launch support.',
    details: ['Live Deployment', 'Full Source Files Handover', 'Ongoing Support'],
    icon: 'Rocket',
  },
];

// Portfolio Categories & Items (strictly aligned with active services)
export const PORTFOLIO_CATEGORIES = [
  { id: 'website', label: 'Websites' },
  { id: 'logo', label: 'Logo Design' },
  { id: 'poster', label: 'Poster Design' },
  { id: 'content-seo', label: 'Blog & SEO' },
];

export const portfolioData: PortfolioItem[] = [
  {
    id: 'p1',
    slug: 'horizon-saas-platform',
    title: 'Horizon Business Portal',
    category: 'website',
    categoryLabel: 'Websites',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    description: 'Custom mobile-first business website engineered for faster load times, clearer navigation, and stronger inquiry conversions.',
    detailedDescription: 'We redesigned Horizon Tech’s legacy marketing pages into a fast React website with structured metadata and streamlined inquiry forms.',
    content: `
      <h2>Client Overview &amp; Challenge</h2>
      <p>Horizon Tech was seeing high bounce rates on mobile devices due to heavy page scripts and an unclear service navigation flow.</p>
      <h2>Engineering &amp; Design Execution</h2>
      <ul>
        <li>Rebuilt core service and landing pages using clean, mobile-first React components.</li>
        <li>Improved page load speed through compressed WebP media, deferred scripts, and clean CSS layout rules.</li>
        <li>Implemented structured JSON-LD organization markup and consistent H1-H3 heading hierarchy.</li>
      </ul>
      <h2>Key Improvements</h2>
      <table>
        <thead><tr><th>Metric</th><th>Before Redesign</th><th>After Netronomic Web Launch</th></tr></thead>
        <tbody>
          <tr><td>Mobile Performance Score</td><td>52 / 100</td><td>95+ / 100</td></tr>
          <tr><td>Largest Contentful Paint (LCP)</td><td>4.8s</td><td>1.1s</td></tr>
          <tr><td>Contact Form Completion Rate</td><td>1.9%</td><td>5.4%</td></tr>
        </tbody>
      </table>
      <blockquote>"Netronomic Web rebuilt our site cleanly and on schedule. Mobile visitors finally browse smoothly and submit quote requests without friction." — Product Lead, Horizon Tech</blockquote>
    `,
    tags: ['React', 'Tailwind CSS', 'Responsive Design', 'Technical SEO'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Schema JSON-LD'],
    client: 'Horizon Tech',
    stats: '95+ Mobile Speed Score',
    date: 'Q3 2026',
    readingTime: '4 min case study',
    featured: true,
  },
  {
    id: 'p3',
    slug: 'aura-minimalist-branding',
    title: 'Aura Minimalist Brand Identity',
    category: 'logo',
    categoryLabel: 'Logo Design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80',
    description: 'Bespoke geometric vector logo system, packaging typography, and brand guidelines for a growing lifestyle business.',
    detailedDescription: 'Crafted an unmistakable monochrome and earth-tone brand identity designed to scale cleanly from browser favicons to print packaging.',
    content: `
      <h2>Brand Positioning Challenge</h2>
      <p>Aura Studio was expanding into direct-to-consumer e-commerce and needed an original, crisp visual identity that worked across web headers and print packaging.</p>
      <h2>Visual Identity Deliverables</h2>
      <ul>
        <li>Developed 4 optical grid variations (primary horizontal lockup, stacked emblem, monogram mark, and inverse dark-surface logo).</li>
        <li>Defined complete color formulas across Hex, RGB, and CMYK specifications for consistent print and web reproduction.</li>
        <li>Produced a practical Brand Style Sheet covering typography pairing, safe-zone spacing, and social avatars.</li>
      </ul>
      <h2>Deliverable Suite</h2>
      <ul>
        <li>Master vector source packages in SVG, AI, EPS, PDF, and transparent PNG.</li>
        <li>Social profile kits and header templates ready for immediate publishing.</li>
      </ul>
    `,
    tags: ['Logo Design', 'Vector Identity', 'Brand Guidelines', 'SVG'],
    technologies: ['Adobe Illustrator', 'Vector Geometry', 'Print Prepress', 'Figma'],
    client: 'Aura Studio',
    stats: 'Full Vector Brand Kit',
    date: 'Q2 2026',
    readingTime: '3 min case study',
    featured: true,
  },
  {
    id: 'p4',
    slug: 'tech-summit-event-posters',
    title: 'Tech Summit Event Posters & Banners',
    category: 'poster',
    categoryLabel: 'Poster Design',
    image: 'https://images.unsplash.com/photo-1542744094-3a31243364d0?auto=format&fit=crop&w=1200&q=80',
    description: 'High-contrast print posters and digital promotional banners engineered for a multi-venue community technology summit.',
    detailedDescription: 'Created a unified visual campaign spanning print posters, event signage, and digital promotional graphics.',
    content: `
      <h2>Campaign Objective</h2>
      <p>The event organizers needed cohesive print and digital posters able to command attention across partner venues and online announcements within a tight 5-day turnaround.</p>
      <h2>Creative Production</h2>
      <ul>
        <li>Designed CMYK 300-DPI print-ready A1/A2 posters with clear typographic hierarchy and scannable registration QR framing.</li>
        <li>Adapted layouts into square and banner aspect ratios for website announcements and social feeds.</li>
        <li>Built editable speaker spotlight poster templates so organizers could publish lineup updates quickly.</li>
      </ul>
    `,
    tags: ['Poster Design', 'Print Media', 'Event Banners', 'Typography'],
    technologies: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'CMYK Print Spec'],
    client: 'Tech Community Summit',
    stats: 'Print & Web Campaign Kit',
    date: 'Q1 2026',
    readingTime: '3 min case study',
    featured: true,
  },
  {
    id: 'p6',
    slug: 'b2b-authority-content-seo-suite',
    title: 'Service Business Blog Writing & Technical SEO',
    category: 'content-seo',
    categoryLabel: 'Blog & SEO',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80',
    description: 'End-to-end technical and on-page SEO setup, blog writing, and Google Business Profile optimization to improve search visibility.',
    detailedDescription: 'Resolved duplicate canonicals, deployed clean meta & schema markup, improved mobile speed, and published structured blog articles targeting customer search questions.',
    content: `
      <h2>Organic Visibility Audit</h2>
      <p>FinServe Solutions had strong domain expertise but struggled with search visibility due to duplicate canonical tags, missing structured schema, slow assets, and thin service copy.</p>
      <h2>Technical &amp; Content Roadmap</h2>
      <ul>
        <li>Standardized canonical URLs, fixed broken internal links, and compressed render-blocking scripts across core pages.</li>
        <li>Published structured, search-focused blog articles organized around real customer questions and clean H1-H3 hierarchy.</li>
        <li>Deployed On-Page Meta &amp; Schema Setup alongside Google Business Profile optimization for local search clarity.</li>
      </ul>
      <h2>Measurable Search Progress</h2>
      <table>
        <thead><tr><th>SEO Metric</th><th>Baseline</th><th>After 6 Months</th></tr></thead>
        <tbody>
          <tr><td>Indexed Service &amp; Blog Pages</td><td>12 Pages</td><td>42 Pages</td></tr>
          <tr><td>Monthly Organic Sessions</td><td>1,400</td><td>4,950</td></tr>
          <tr><td>Technical Crawl Errors</td><td>38</td><td>0</td></tr>
        </tbody>
      </table>
    `,
    tags: ['Technical SEO', 'Schema JSON-LD', 'Blog Writing', 'Google Business Profile'],
    technologies: ['Technical SEO', 'Schema JSON-LD', 'Search Console', 'Core Web Vitals'],
    client: 'FinServe Solutions',
    stats: 'Zero Crawl Errors & 3.5x Traffic',
    date: 'Q3 2026',
    readingTime: '5 min case study',
    featured: true,
  },
];

// Pricing (3 Tiers — strictly aligned with active services)
export const pricingData: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic Starter',
    priceMonthly: 199,
    priceOneTime: 299,
    description: 'Ideal for small businesses launching a clean online presence.',
    features: [
      'Website Design & Development (3-5 Pages)',
      'Logo & Poster Design (1 Vector Concept & 2 Posters)',
      'Blog Writing (1 Researched Article)',
      'On-Page Meta & Schema Setup',
      'Technical Speed Optimization (Core Assets)',
      '1 Week Free Support',
    ],
    notIncluded: ['Google Business Profile Setup'],
  },
  {
    id: 'standard',
    name: 'Growth Professional',
    badge: 'Best Value',
    popular: true,
    priceMonthly: 499,
    priceOneTime: 699,
    description: 'Comprehensive package for growing small businesses building visibility and trust.',
    features: [
      'Website Design & Development (Up to 10 Pages)',
      'Logo & Poster Design (3 Concepts, Posters & Guide)',
      'Blog Writing (4 SEO Articles)',
      'On-Page Meta & Schema Setup (Full Site)',
      'Technical Speed Optimization & Core Web Vitals',
      'Google Business Profile Setup',
      '1 Month Dedicated Support',
    ],
  },
  {
    id: 'premium',
    name: 'Business Scale',
    priceMonthly: 999,
    priceOneTime: 1499,
    description: 'Full-scope website, brand kit, ongoing blog writing, and technical SEO support.',
    features: [
      'Custom Website Design & Development (Full Portal)',
      'Complete Logo & Poster Branding Kit',
      'Blog Writing (8 Authority Articles)',
      'On-Page Meta & Schema Setup (Advanced Graph)',
      'Technical Speed Optimization & Caching Audit',
      'Google Business Profile Setup & Local Citations',
      'Priority Ongoing Support',
    ],
  },
];

// Testimonials
export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Founder',
    company: 'Luminary Studio',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'Netronomic Web rebuilt our company website and structured our blog articles cleanly. Pages load fast on mobile and inquiries have grown steadily.',
    serviceUsed: 'Website Design & Development + Blog Writing',
  },
  {
    id: 'test-2',
    name: 'Rajesh Sharma',
    role: 'Operations Director',
    company: 'FinEdge Advisory',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'Their On-Page Meta & Schema Setup, Technical Speed Optimization, and Google Business Profile Setup noticeably improved our search visibility and local map inquiries.',
    serviceUsed: 'Technical & On-Page SEO',
  },
  {
    id: 'test-3',
    name: 'Elena Rostova',
    role: 'Owner',
    company: 'Vogue Essentials',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'Our new logo and promotional posters looked sharp across both print and web. All vector source files arrived organized and ready to use.',
    serviceUsed: 'Logo & Poster Design',
  },
];

// FAQ
export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How do we get started with a project?',
    answer: 'Click "Get Started" or message us on WhatsApp with your project details. We schedule a brief discovery chat, share a clear proposal, and begin work upon agreement.',
  },
  {
    id: 'faq-2',
    category: 'Websites',
    question: 'What is included in Website Design & Development?',
    answer: 'Our website builds include mobile-first responsive layouts, clean code, Technical Speed Optimization, contact forms, On-Page Meta & Schema Setup, and complete source files.',
  },
  {
    id: 'faq-3',
    category: 'SEO',
    question: 'What does your SEO service cover?',
    answer: 'We focus on technical and on-page SEO to improve search visibility—covering On-Page Meta & Schema Setup, Technical Speed Optimization, and Google Business Profile Setup.',
  },
  {
    id: 'faq-4',
    category: 'Design & Content',
    question: 'What do I receive with Logo & Poster Design and Blog Writing?',
    answer: 'Logo & Poster Design includes scalable vector source files (SVG, AI, EPS, PNG, PDF) and print-ready posters. Blog Writing delivers original, keyword-researched articles with meta titles and descriptions.',
  },
  {
    id: 'faq-5',
    category: 'Turnaround',
    question: 'How fast can you deliver a project?',
    answer: 'Standard small-business websites and branding deliverables typically launch within 5 to 7 days, while larger multi-page builds take 2 to 3 weeks depending on scope.',
  },
  {
    id: 'faq-6',
    category: 'Revisions',
    question: 'What if I need changes after delivery?',
    answer: 'We include collaborative revisions during the review stage until you are satisfied, plus post-delivery support windows based on your selected plan.',
  },
];
