import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Download,
  Globe,
  Gauge,
  RotateCcw,
  Search,
  Share2,
  Code2,
  Smartphone,
  Monitor,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface MetaTagGeneratorProps {
  onNavigateRoute: (routePath: string, sectionId?: string) => void;
}

interface MetaFormState {
  title: string;
  description: string;
  focusKeyword: string;
  keywords: string;
  canonicalUrl: string;
  siteName: string;
  ogType: 'website' | 'article' | 'product';
  ogImage: string;
  twitterCard: 'summary_large_image' | 'summary';
  twitterHandle: string;
  robotsIndex: 'index' | 'noindex';
  robotsFollow: 'follow' | 'nofollow';
  charset: string;
  viewport: string;
  author: string;
  themeColor: string;
}

const PRESETS: Record<string, Partial<MetaFormState>> = {
  agency: {
    title: 'Netronomic Web | Web Design, Branding, Blog Writing & SEO',
    description:
      'Built for growing small businesses—Netronomic Web provides Website Design & Development, Logo & Poster Design, Blog Writing, and Technical & On-Page SEO.',
    focusKeyword: 'small business web design and SEO',
    keywords: 'website design and development, logo and poster design, blog writing, technical SEO, Netronomic Web',
    canonicalUrl: 'https://netronomic.com/',
    siteName: 'Netronomic Web',
    ogType: 'website',
    ogImage: 'https://netronomic.com/og-image.jpg',
    twitterCard: 'summary_large_image',
    twitterHandle: '@netronomic',
  },
  article: {
    title: 'Core Web Vitals Playbook: Cut LCP Under 1.0s (2026)',
    description:
      'Step-by-step engineering checklist to eliminate render-blocking CSS, preload hero media, and hit 99+ Core Web Vitals scores on React and WordPress sites.',
    focusKeyword: 'Core Web Vitals',
    keywords: 'Core Web Vitals, LCP optimization, INP, page speed engineering',
    canonicalUrl: 'https://netronomic.com/blog/mastering-core-web-vitals-2026',
    siteName: 'Netronomic Web',
    ogType: 'article',
    ogImage: 'https://netronomic.com/og-image.jpg',
    twitterCard: 'summary_large_image',
    twitterHandle: '@netronomic',
  },
  saas: {
    title: 'Horizon Analytics — Real-Time SaaS Revenue Telemetry',
    description:
      'Track subscription cohorts, churn signals, and Stripe MRR in real time with sub-second dashboards built for modern SaaS product teams. Try free for 14 days.',
    focusKeyword: 'SaaS Analytics',
    keywords: 'SaaS analytics, MRR tracking, cohort retention dashboard',
    canonicalUrl: 'https://example.com/analytics',
    siteName: 'Horizon',
    ogType: 'product',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    twitterCard: 'summary_large_image',
    twitterHandle: '@horizonhq',
  },
};

const INITIAL_STATE: MetaFormState = {
  title: PRESETS.agency.title || '',
  description: PRESETS.agency.description || '',
  focusKeyword: PRESETS.agency.focusKeyword || '',
  keywords: PRESETS.agency.keywords || '',
  canonicalUrl: PRESETS.agency.canonicalUrl || 'https://netronomic.com/',
  siteName: PRESETS.agency.siteName || 'Netronomic Web',
  ogType: 'website',
  ogImage: PRESETS.agency.ogImage || 'https://netronomic.com/og-image.jpg',
  twitterCard: 'summary_large_image',
  twitterHandle: '@netronomic',
  robotsIndex: 'index',
  robotsFollow: 'follow',
  charset: 'UTF-8',
  viewport: 'width=device-width, initial-scale=1.0',
  author: 'Netronomic Web',
  themeColor: '#0284c7',
};

const escapeHtmlAttr = (val: string): string =>
  val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeHtmlText = (val: string): string =>
  val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const MetaTagGenerator: React.FC<MetaTagGeneratorProps> = ({ onNavigateRoute }) => {
  const [form, setForm] = useState<MetaFormState>(INITIAL_STATE);
  const [serpDevice, setSerpDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof MetaFormState>(key: K, value: MetaFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (presetKey: keyof typeof PRESETS) => {
    const preset = PRESETS[presetKey];
    if (!preset) return;
    setForm((prev) => ({ ...prev, ...preset }));
  };

  const handleReset = () => {
    setForm({
      ...INITIAL_STATE,
      title: '',
      description: '',
      focusKeyword: '',
      keywords: '',
      canonicalUrl: '',
      ogImage: '',
    });
  };

  // Approximate SERP pixel width (~9.3px avg per title char, ~6.2px avg per description char)
  const titleLen = form.title.trim().length;
  const titlePx = Math.round(titleLen * 9.2);
  const descLen = form.description.trim().length;
  const descPx = Math.round(descLen * 6.1);

  const titleStatus =
    titleLen === 0 ? 'empty' : titleLen >= 30 && titleLen <= 60 ? 'optimal' : titleLen < 30 ? 'short' : 'long';
  const descStatus =
    descLen === 0 ? 'empty' : descLen >= 120 && descLen <= 160 ? 'optimal' : descLen < 120 ? 'short' : 'long';

  const generatedHtml = useMemo(() => {
    const lines: string[] = [];
    lines.push('<!-- Primary Meta Tags -->');
    if (form.charset) lines.push(`<meta charset="${escapeHtmlAttr(form.charset)}" />`);
    if (form.viewport) lines.push(`<meta name="viewport" content="${escapeHtmlAttr(form.viewport)}" />`);
    if (form.themeColor) lines.push(`<meta name="theme-color" content="${escapeHtmlAttr(form.themeColor)}" />`);
    lines.push(`<title>${escapeHtmlText(form.title || 'Page Title')}</title>`);
    if (form.description) {
      lines.push(`<meta name="description" content="${escapeHtmlAttr(form.description)}" />`);
    }
    if (form.keywords.trim()) {
      lines.push(`<meta name="keywords" content="${escapeHtmlAttr(form.keywords)}" />`);
    }
    if (form.author.trim()) {
      lines.push(`<meta name="author" content="${escapeHtmlAttr(form.author)}" />`);
    }
    lines.push(`<meta name="robots" content="${form.robotsIndex}, ${form.robotsFollow}" />`);
    if (form.canonicalUrl.trim()) {
      lines.push(`<link rel="canonical" href="${escapeHtmlAttr(form.canonicalUrl)}" />`);
    }

    lines.push('');
    lines.push('<!-- Open Graph / Facebook / LinkedIn -->');
    lines.push(`<meta property="og:type" content="${escapeHtmlAttr(form.ogType)}" />`);
    if (form.siteName.trim()) {
      lines.push(`<meta property="og:site_name" content="${escapeHtmlAttr(form.siteName)}" />`);
    }
    lines.push(`<meta property="og:title" content="${escapeHtmlAttr(form.title || 'Page Title')}" />`);
    if (form.description) {
      lines.push(`<meta property="og:description" content="${escapeHtmlAttr(form.description)}" />`);
    }
    if (form.canonicalUrl.trim()) {
      lines.push(`<meta property="og:url" content="${escapeHtmlAttr(form.canonicalUrl)}" />`);
    }
    if (form.ogImage.trim()) {
      lines.push(`<meta property="og:image" content="${escapeHtmlAttr(form.ogImage)}" />`);
    }

    lines.push('');
    lines.push('<!-- Twitter Card -->');
    lines.push(`<meta name="twitter:card" content="${escapeHtmlAttr(form.twitterCard)}" />`);
    if (form.twitterHandle.trim()) {
      lines.push(`<meta name="twitter:site" content="${escapeHtmlAttr(form.twitterHandle)}" />`);
    }
    lines.push(`<meta name="twitter:title" content="${escapeHtmlAttr(form.title || 'Page Title')}" />`);
    if (form.description) {
      lines.push(`<meta name="twitter:description" content="${escapeHtmlAttr(form.description)}" />`);
    }
    if (form.ogImage.trim()) {
      lines.push(`<meta name="twitter:image" content="${escapeHtmlAttr(form.ogImage)}" />`);
    }

    return lines.join('\n');
  }, [form]);

  const auditChecks = useMemo(() => {
    const kw = form.focusKeyword.trim().toLowerCase();
    const titleHasKw = kw ? form.title.toLowerCase().includes(kw) : true;
    const descHasKw = kw ? form.description.toLowerCase().includes(kw) : true;
    const canonicalHttps = form.canonicalUrl.trim().startsWith('https://');
    const ogImageValid = form.ogImage.trim().startsWith('https://');

    const items = [
      {
        label: `Title tag length (${titleLen}/60 chars)`,
        ok: titleLen >= 30 && titleLen <= 60,
        detail:
          titleLen === 0
            ? 'Enter a unique page title.'
            : titleLen <= 60 && titleLen >= 30
            ? 'Optimal range to avoid Google SERP truncation (~580px).'
            : titleLen < 30
            ? 'Add descriptive value keywords to reach 30–60 chars.'
            : 'Shorten under 60 characters so it does not truncate in search results.',
      },
      {
        label: `Meta description length (${descLen}/160 chars)`,
        ok: descLen >= 120 && descLen <= 160,
        detail:
          descLen === 0
            ? 'Add a clear value proposition + call to action.'
            : descLen >= 120 && descLen <= 160
            ? 'Ideal 120–160 character length for desktop & mobile SERPs.'
            : descLen < 120
            ? 'Expand summary to 120–160 characters for better SERP CTR.'
            : 'Trim under 160 characters to keep key CTA text visible.',
      },
      {
        label: 'Focus keyword placement',
        ok: Boolean(kw ? titleHasKw && descHasKw : titleLen > 0),
        detail: !kw
          ? 'Optional: enter a focus keyword to check title and description placement.'
          : titleHasKw && descHasKw
          ? `Focus keyword "${form.focusKeyword}" appears in both Title and Meta Description.`
          : 'Include your focus keyword naturally in both the Title and Meta Description.',
      },
      {
        label: 'Canonical HTTPS & Open Graph image',
        ok: canonicalHttps && ogImageValid,
        detail:
          canonicalHttps && ogImageValid
            ? 'Absolute HTTPS canonical URL and social share image configured.'
            : 'Use absolute https:// URLs for canonical and og:image (1200x630px recommended).',
      },
    ];

    const score = Math.round((items.filter((i) => i.ok).length / items.length) * 100);
    return { items, score };
  }, [form, titleLen, descLen]);

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(generatedHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([`<head>\n${generatedHtml}\n</head>`], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'netronomic-meta-tags.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const displayUrl = (() => {
    try {
      const u = new URL(form.canonicalUrl || 'https://netronomic.com');
      const pathParts = u.pathname.split('/').filter(Boolean);
      return `${u.hostname}${pathParts.length ? ' › ' + pathParts.join(' › ') : ''}`;
    } catch {
      return form.canonicalUrl || 'netronomic.com';
    }
  })();

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-24">
      {/* Header Band */}
      <div className="bg-slate-900 border-b border-slate-800 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-sky-400">
              <span>Netronomic Web Free SEO Suite</span>
              <span className="text-slate-600">•</span>
              <button
                onClick={() => onNavigateRoute('/tools/website-speed-test')}
                className="text-slate-300 hover:text-sky-300 underline underline-offset-4 cursor-pointer"
              >
                Switch to Website Speed Test
              </button>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Free Meta Tag Generator &amp; SERP Preview Studio
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Generate clean HTML meta titles, descriptions, canonical links, Open Graph social tags, and Twitter Cards with real-time Google SERP pixel checks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigateRoute('/tools/website-speed-test')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Gauge className="w-4 h-4 text-sky-400" />
              <span>Run Website Speed Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Preset Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-8 flex flex-wrap items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">Load Template:</span>
            <button
              onClick={() => applyPreset('agency')}
              className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold transition-colors cursor-pointer"
            >
              Agency Homepage
            </button>
            <button
              onClick={() => applyPreset('article')}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              Technical Blog Post
            </button>
            <button
              onClick={() => applyPreset('saas')}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              SaaS Product Page
            </button>
          </div>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear All Fields</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Search className="w-5 h-5 text-sky-500" />
                  <span>Primary Search Metadata</span>
                </h2>
                <span className="text-xs font-bold tabular-nums text-slate-500">
                  Readiness: <strong className={auditChecks.score === 100 ? 'text-emerald-600' : 'text-sky-600'}>{auditChecks.score}%</strong>
                </span>
              </div>

              {/* Page Title */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="meta-title-input" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Page Title (&lt;title&gt;) *
                  </label>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      titleStatus === 'optimal'
                        ? 'text-emerald-600'
                        : titleStatus === 'long'
                        ? 'text-amber-600'
                        : 'text-slate-500'
                    }`}
                  >
                    {titleLen} / 60 chars (~{titlePx}px)
                  </span>
                </div>
                <input
                  id="meta-title-input"
                  type="text"
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="Enter a concise, keyword-first title (50–60 characters)..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
                />
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      titleStatus === 'optimal'
                        ? 'bg-emerald-500'
                        : titleStatus === 'long'
                        ? 'bg-amber-500'
                        : 'bg-sky-500'
                    }`}
                    style={{ width: `${Math.min(100, Math.round((titleLen / 65) * 100))}%` }}
                  />
                </div>
              </div>

              {/* Meta Description */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="meta-desc-input" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Meta Description *
                  </label>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      descStatus === 'optimal'
                        ? 'text-emerald-600'
                        : descStatus === 'long'
                        ? 'text-amber-600'
                        : 'text-slate-500'
                    }`}
                  >
                    {descLen} / 160 chars (~{descPx}px)
                  </span>
                </div>
                <textarea
                  id="meta-desc-input"
                  rows={3}
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Summarize your page value and include a natural CTA (120–160 characters)..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white leading-relaxed"
                />
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      descStatus === 'optimal'
                        ? 'bg-emerald-500'
                        : descStatus === 'long'
                        ? 'bg-amber-500'
                        : 'bg-sky-500'
                    }`}
                    style={{ width: `${Math.min(100, Math.round((descLen / 165) * 100))}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="focus-kw" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Target Focus Keyword
                  </label>
                  <input
                    id="focus-kw"
                    type="text"
                    value={form.focusKeyword}
                    onChange={(e) => updateField('focusKeyword', e.target.value)}
                    placeholder="e.g. technical SEO"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="canonical-url" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Canonical URL
                  </label>
                  <input
                    id="canonical-url"
                    type="url"
                    value={form.canonicalUrl}
                    onChange={(e) => updateField('canonicalUrl', e.target.value)}
                    placeholder="https://netronomic.com/page"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="meta-keywords" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Meta Keywords (Comma-Separated)
                </label>
                <input
                  id="meta-keywords"
                  type="text"
                  value={form.keywords}
                  onChange={(e) => updateField('keywords', e.target.value)}
                  placeholder="seo tools, meta tags, web performance"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </section>

            {/* Open Graph & Crawler Directives */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
                <Share2 className="w-5 h-5 text-sky-500" />
                <span>Open Graph, Twitter Card &amp; Robots</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Site Name</label>
                  <input
                    type="text"
                    value={form.siteName}
                    onChange={(e) => updateField('siteName', e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">OG Type</label>
                  <select
                    value={form.ogType}
                    onChange={(e) => updateField('ogType', e.target.value as MetaFormState['ogType'])}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="website">website</option>
                    <option value="article">article</option>
                    <option value="product">product</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">OG Image URL</label>
                  <input
                    type="url"
                    value={form.ogImage}
                    onChange={(e) => updateField('ogImage', e.target.value)}
                    placeholder="https://netronomic.com/og-image.jpg"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Twitter Handle</label>
                  <input
                    type="text"
                    value={form.twitterHandle}
                    onChange={(e) => updateField('twitterHandle', e.target.value)}
                    placeholder="@netronomic"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Robots Indexing</label>
                  <select
                    value={form.robotsIndex}
                    onChange={(e) => updateField('robotsIndex', e.target.value as 'index' | 'noindex')}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="index">index (Allow)</option>
                    <option value="noindex">noindex (Hide)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Link Crawling</label>
                  <select
                    value={form.robotsFollow}
                    onChange={(e) => updateField('robotsFollow', e.target.value as 'follow' | 'nofollow')}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="follow">follow</option>
                    <option value="nofollow">nofollow</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Twitter Card</label>
                  <select
                    value={form.twitterCard}
                    onChange={(e) => updateField('twitterCard', e.target.value as 'summary_large_image' | 'summary')}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="summary_large_image">summary_large_image</option>
                    <option value="summary">summary</option>
                  </select>
                </div>
              </div>
            </section>
          </div>

          {/* Right Live Preview & Code Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Google SERP Preview */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-sky-500" />
                  <span>Live Google SERP Preview</span>
                </h2>
                <div className="inline-flex rounded-lg bg-slate-100 p-1">
                  <button
                    onClick={() => setSerpDevice('desktop')}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1 cursor-pointer ${
                      serpDevice === 'desktop' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    onClick={() => setSerpDevice('mobile')}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1 cursor-pointer ${
                      serpDevice === 'mobile' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border border-slate-100 bg-white ${
                  serpDevice === 'mobile' ? 'max-w-[360px] mx-auto' : 'w-full'
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-slate-600 mb-1">
                  <div className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 font-black flex items-center justify-center text-[10px]">
                    {(form.siteName || 'N')[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-slate-800 truncate">{form.siteName || 'Netronomic Web'}</div>
                    <div className="text-[11px] text-slate-500 truncate">{displayUrl}</div>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-[#1a0dab] hover:underline leading-snug line-clamp-2">
                  {form.title || 'Enter a page title to preview Google SERP headline'}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#4d5156] mt-1 leading-relaxed line-clamp-3">
                  {form.description ||
                    'Your meta description appears here in search results. Write a clear summary between 120 and 160 characters.'}
                </p>
              </div>
            </section>

            {/* SEO Checklist */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Sparkles className="w-4 h-4 text-sky-500" />
                <span>Real-Time Tag Audit</span>
              </h2>
              <ul className="space-y-3">
                {auditChecks.items.map((check) => (
                  <li key={check.label} className="flex items-start gap-2.5 text-xs">
                    {check.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-bold text-slate-800">{check.label}</div>
                      <div className="text-slate-500 mt-0.5">{check.detail}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Generated HTML Output */}
            <section className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-lg">
              <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  <span>Ready-to-Paste &lt;head&gt; HTML</span>
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownloadHtml}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                    title="Download HTML meta tags file"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>.html</span>
                  </button>
                  <button
                    onClick={handleCopyHtml}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Tags'}</span>
                  </button>
                </div>
              </div>
              <pre className="p-4 text-[11px] sm:text-xs font-mono text-sky-200 overflow-x-auto leading-relaxed max-h-[360px]">
                <code>{generatedHtml}</code>
              </pre>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
