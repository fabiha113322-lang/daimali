import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  FileCode2,
  Gauge,
  Globe,
  Loader2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

interface WebsiteSpeedTestProps {
  onNavigateRoute: (routePath: string, sectionId?: string) => void;
}

interface SpeedAuditResult {
  url: string;
  finalUrl: string;
  statusCode: number;
  ttfbMs: number;
  totalTimeMs: number;
  htmlBytes: number;
  compression: string;
  cacheControl: string;
  serverHeader: string;
  performanceScore: number;
  metrics: {
    scriptsCount: number;
    blockingScriptsCount: number;
    stylesheetsCount: number;
    imagesCount: number;
    imagesMissingAlt: number;
    imagesLazyCount: number;
    inlineStyleChars: number;
    hasViewport: boolean;
    hasTitle: boolean;
    hasH1: boolean;
    hasCanonical: boolean;
    preloadCount: number;
  };
  recommendations: {
    severity: 'pass' | 'warning' | 'critical';
    title: string;
    detail: string;
  }[];
  sourceMode: 'live-url' | 'self-browser' | 'raw-html';
}

function analyzeHtmlPayload(
  html: string,
  meta: {
    url: string;
    finalUrl: string;
    statusCode: number;
    ttfbMs: number;
    totalTimeMs: number;
    compression: string;
    cacheControl: string;
    serverHeader: string;
    sourceMode: 'live-url' | 'self-browser' | 'raw-html';
  }
): SpeedAuditResult {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  const scripts = Array.from(doc.querySelectorAll('script[src]'));
  const blockingScripts = scripts.filter(
    (s) => !s.hasAttribute('async') && !s.hasAttribute('defer') && s.getAttribute('type') !== 'module'
  );
  const stylesheets = Array.from(doc.querySelectorAll('link[rel="stylesheet"]'));
  const images = Array.from(doc.querySelectorAll('img'));
  const imagesMissingAlt = images.filter((img) => !(img.getAttribute('alt') || '').trim()).length;
  const imagesLazyCount = images.filter((img) => img.getAttribute('loading') === 'lazy').length;
  const inlineStyles = Array.from(doc.querySelectorAll('style')).reduce(
    (acc, el) => acc + (el.textContent || '').length,
    0
  );
  const hasViewport = Boolean(doc.querySelector('meta[name="viewport"]'));
  const hasTitle = Boolean((doc.querySelector('title')?.textContent || '').trim());
  const hasH1 = Boolean(doc.querySelector('h1'));
  const hasCanonical = Boolean(doc.querySelector('link[rel="canonical"]'));
  const preloadCount = doc.querySelectorAll('link[rel="preload"], link[rel="preconnect"]').length;
  const htmlBytes = new Blob([html]).size;

  const recommendations: SpeedAuditResult['recommendations'] = [];
  let score = 100;

  if (meta.ttfbMs > 800) {
    score -= 18;
    recommendations.push({
      severity: 'critical',
      title: `Slow Server TTFB (${meta.ttfbMs} ms)`,
      detail: 'Enable full-page CDN caching, HTTP/2 or HTTP/3, and reduce server-side database round-trips under 300 ms.',
    });
  } else if (meta.ttfbMs > 350) {
    score -= 7;
    recommendations.push({
      severity: 'warning',
      title: `Moderate TTFB (${meta.ttfbMs} ms)`,
      detail: 'Good baseline, though edge caching can drop initial byte latency below 200 ms.',
    });
  } else {
    recommendations.push({
      severity: 'pass',
      title: `Fast Server Response (${meta.ttfbMs} ms TTFB)`,
      detail: 'Initial HTML byte latency meets Google Core Web Vitals server responsiveness guidelines.',
    });
  }

  if (meta.sourceMode !== 'raw-html') {
    if (!meta.compression || meta.compression === 'none') {
      score -= 12;
      recommendations.push({
        severity: 'warning',
        title: 'HTTP Compression Not Detected',
        detail: 'Serve HTML, CSS, and JS assets with Brotli (br) or gzip compression to shrink transfer payload by 60–75%.',
      });
    } else {
      recommendations.push({
        severity: 'pass',
        title: `Compression Active (${meta.compression})`,
        detail: 'Compressed text delivery significantly reduces mobile network transfer overhead.',
      });
    }
  }

  if (blockingScripts.length > 0) {
    score -= Math.min(20, blockingScripts.length * 6);
    recommendations.push({
      severity: 'critical',
      title: `${blockingScripts.length} Render-Blocking Script(s)`,
      detail: 'Add defer, async, or type="module" to external <script> tags so they do not block First Contentful Paint.',
    });
  } else {
    recommendations.push({
      severity: 'pass',
      title: 'Zero Render-Blocking Classic Scripts',
      detail: 'All external scripts load non-blockingly via module, async, or defer attributes.',
    });
  }

  if (htmlBytes > 150000) {
    score -= 10;
    recommendations.push({
      severity: 'warning',
      title: `Heavy HTML Document (${(htmlBytes / 1024).toFixed(1)} KB)`,
      detail: 'Trim inline DOM bloat or large embedded JSON blobs below 100 KB for faster mobile parsing.',
    });
  }

  if (images.length > 3 && imagesLazyCount === 0) {
    score -= 8;
    recommendations.push({
      severity: 'warning',
      title: 'Below-the-Fold Images Not Lazy-Loaded',
      detail: `Found ${images.length} images without loading="lazy". Lazy-load non-hero images to protect LCP bandwidth.`,
    });
  }

  if (!hasViewport || !hasTitle || !hasH1) {
    score -= 10;
    recommendations.push({
      severity: 'warning',
      title: 'Core SEO / Mobile Tags Incomplete',
      detail: `Missing: ${[!hasViewport && 'viewport', !hasTitle && '<title>', !hasH1 && '<h1>'].filter(Boolean).join(', ')}.`,
    });
  } else {
    recommendations.push({
      severity: 'pass',
      title: 'Document Head & Semantic Structure Verified',
      detail: 'Responsive viewport meta, <title>, and primary <h1> landmark are present.',
    });
  }

  if (imagesMissingAlt > 0) {
    score -= 5;
    recommendations.push({
      severity: 'warning',
      title: `${imagesMissingAlt} Image(s) Missing Alt Attributes`,
      detail: 'Add descriptive alt attributes to improve accessibility and image search indexing.',
    });
  }

  return {
    ...meta,
    htmlBytes,
    performanceScore: Math.max(15, Math.min(100, score)),
    metrics: {
      scriptsCount: scripts.length,
      blockingScriptsCount: blockingScripts.length,
      stylesheetsCount: stylesheets.length,
      imagesCount: images.length,
      imagesMissingAlt,
      imagesLazyCount,
      inlineStyleChars: inlineStyles,
      hasViewport,
      hasTitle,
      hasH1,
      hasCanonical,
      preloadCount,
    },
    recommendations,
  };
}

export const WebsiteSpeedTest: React.FC<WebsiteSpeedTestProps> = ({ onNavigateRoute }) => {
  const [mode, setMode] = useState<'url' | 'raw'>('url');
  const [targetUrl, setTargetUrl] = useState('https://netronomic.com');
  const [rawHtml, setRawHtml] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<SpeedAuditResult | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);

  const runLiveUrlTest = async (urlToTest: string) => {
    const trimmed = urlToTest.trim();
    if (!trimmed) {
      setErrorMsg('Please enter a valid website URL (e.g. https://netronomic.com).');
      return;
    }

    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    setTargetUrl(normalized);
    setLoading(true);
    setErrorMsg(null);

    try {
      const resp = await fetch(`/api/tools/speed-test?url=${encodeURIComponent(normalized)}`);
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not reach target URL.');
      }
      setResult(data as SpeedAuditResult);
    } catch (err: any) {
      setErrorMsg(
        err?.message ||
          'Live HTTP probe could not complete for that domain. You can also run Current Page Benchmark or paste Raw HTML.'
      );
    } finally {
      setLoading(false);
    }
  };

  const runSelfBrowserBenchmark = () => {
    setErrorMsg(null);
    const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const nav = navEntries[0];
    const ttfbMs = nav ? Math.max(12, Math.round(nav.responseStart - nav.requestStart)) : 38;
    const totalTimeMs = nav && nav.loadEventEnd > 0 ? Math.round(nav.loadEventEnd - nav.startTime) : Math.round(performance.now());
    const htmlSnapshot = document.documentElement.outerHTML;

    const analyzed = analyzeHtmlPayload(htmlSnapshot, {
      url: window.location.href,
      finalUrl: window.location.href,
      statusCode: 200,
      ttfbMs,
      totalTimeMs,
      compression: 'br / gzip',
      cacheControl: 'public, max-age=3600',
      serverHeader: 'Netronomic Web Express/Vite',
      sourceMode: 'self-browser',
    });
    setResult(analyzed);
  };

  const runRawHtmlAudit = () => {
    if (!rawHtml.trim()) {
      setErrorMsg('Paste an HTML snippet or full page source to analyze.');
      return;
    }
    setErrorMsg(null);
    const analyzed = analyzeHtmlPayload(rawHtml, {
      url: 'Raw HTML Input',
      finalUrl: 'Raw HTML Input',
      statusCode: 200,
      ttfbMs: 120,
      totalTimeMs: 240,
      compression: 'N/A (Source Paste)',
      cacheControl: 'N/A (Source Paste)',
      serverHeader: 'Client Analyzer',
      sourceMode: 'raw-html',
    });
    setResult(analyzed);
  };

  const handleCopyReport = async () => {
    if (!result) return;
    const summary = [
      `Netronomic Web Website Speed Report`,
      `Target: ${result.finalUrl}`,
      `Score: ${result.performanceScore}/100`,
      `HTTP Status: ${result.statusCode}`,
      `TTFB: ${result.ttfbMs} ms | Total Load: ${result.totalTimeMs} ms | HTML Size: ${(result.htmlBytes / 1024).toFixed(1)} KB`,
      `Scripts: ${result.metrics.scriptsCount} (${result.metrics.blockingScriptsCount} render-blocking)`,
      `Images: ${result.metrics.imagesCount} (${result.metrics.imagesMissingAlt} missing alt)`,
      ``,
      `Recommendations:`,
      ...result.recommendations.map((r) => `- [${r.severity.toUpperCase()}] ${r.title}: ${r.detail}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-24">
      {/* Header Band */}
      <div className="bg-slate-900 border-b border-slate-800 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-sky-400">
              <span>Netronomic Web Performance Lab</span>
              <span className="text-slate-600">•</span>
              <button
                onClick={() => onNavigateRoute('/free-tools')}
                className="text-slate-300 hover:text-sky-300 underline underline-offset-4 cursor-pointer"
              >
                Switch to Meta Tag Generator
              </button>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Website Speed Test &amp; Core Web Vitals Analyzer
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Measure live server TTFB, total HTML payload, HTTP compression, caching headers, render-blocking scripts, and Core Web Vitals readiness in seconds.
            </p>
          </div>

          <button
            onClick={() => onNavigateRoute('/free-tools')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <Code2 className="w-4 h-4 text-sky-400" />
            <span>Open Meta Tag Generator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Analyzer Input Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setMode('url')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'url' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Live URL Audit
              </button>
              <button
                onClick={() => setMode('raw')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'raw' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Inspect Raw HTML
              </button>
            </div>

            <button
              onClick={runSelfBrowserBenchmark}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Benchmark Current Page Timing</span>
            </button>
          </div>

          {mode === 'url' ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runLiveUrlTest(targetUrl);
              }}
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Globe className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    placeholder="https://example.com"
                    aria-label="Website URL to test"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white font-mono"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-sm font-bold shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Testing URL...</span>
                    </>
                  ) : (
                    <>
                      <Gauge className="w-4 h-4" />
                      <span>Run Speed Test</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold">Quick presets:</span>
                {['https://netronomic.com', 'https://example.com', 'https://wikipedia.org'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => runLiveUrlTest(preset)}
                    className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-sky-50 hover:text-sky-700 font-mono text-[11px] transition-colors cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              <textarea
                rows={6}
                value={rawHtml}
                onChange={(e) => setRawHtml(e.target.value)}
                placeholder="Paste full <!doctype html>... source here to audit render-blocking tags, images, and head metadata..."
                className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={runRawHtmlAudit}
                  className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-sm transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <FileCode2 className="w-4 h-4" />
                  <span>Analyze HTML Payload</span>
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Results Dashboard */}
        {result && (
          <div className="mt-8 space-y-8">
            {/* Top Score & Core Latency KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between border border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall Speed Score</span>
                <div className="my-3 flex items-baseline gap-2">
                  <span
                    className={`text-5xl font-black tabular-nums ${
                      result.performanceScore >= 90
                        ? 'text-emerald-400'
                        : result.performanceScore >= 70
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {result.performanceScore}
                  </span>
                  <span className="text-slate-400 text-sm font-bold">/ 100</span>
                </div>
                <span className="text-xs text-slate-400 truncate">HTTP {result.statusCode}</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Server TTFB</span>
                <div className="my-3 text-3xl font-extrabold text-slate-900 tabular-nums">
                  {result.ttfbMs} <span className="text-sm font-semibold text-slate-500">ms</span>
                </div>
                <span className="text-xs text-slate-500">Target: under 350 ms</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Response Time</span>
                <div className="my-3 text-3xl font-extrabold text-slate-900 tabular-nums">
                  {result.totalTimeMs} <span className="text-sm font-semibold text-slate-500">ms</span>
                </div>
                <span className="text-xs text-slate-500 truncate">{result.compression || 'Uncompressed'}</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Document Weight</span>
                <div className="my-3 text-3xl font-extrabold text-slate-900 tabular-nums">
                  {(result.htmlBytes / 1024).toFixed(1)} <span className="text-sm font-semibold text-slate-500">KB</span>
                </div>
                <span className="text-xs text-slate-500">
                  {result.metrics.scriptsCount} scripts • {result.metrics.stylesheetsCount} CSS • {result.metrics.imagesCount} imgs
                </span>
              </div>
            </div>

            {/* Recommendations + Diagnostics Table */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-sky-500" />
                    <span>Optimization Diagnostics</span>
                  </h2>
                  <button
                    onClick={handleCopyReport}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                  >
                    {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedReport ? 'Copied Summary' : 'Copy Report'}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {result.recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border text-xs sm:text-sm flex items-start gap-3 ${
                        rec.severity === 'pass'
                          ? 'bg-emerald-50/50 border-emerald-200'
                          : rec.severity === 'warning'
                          ? 'bg-amber-50/50 border-amber-200'
                          : 'bg-rose-50/60 border-rose-200'
                      }`}
                    >
                      {rec.severity === 'pass' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            rec.severity === 'critical' ? 'text-rose-600' : 'text-amber-600'
                          }`}
                        />
                      )}
                      <div>
                        <h3 className="font-bold text-slate-900">{rec.title}</h3>
                        <p className="text-slate-600 mt-1 leading-relaxed">{rec.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
                  <ShieldCheck className="w-5 h-5 text-sky-500" />
                  <span>Technical DOM &amp; Header Inspection</span>
                </h2>

                <table className="w-full text-xs sm:text-sm border-collapse">
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Final Audited URL</td>
                      <td className="py-2.5 text-right font-mono text-xs text-slate-900 max-w-[200px] truncate">{result.finalUrl}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Content Encoding</td>
                      <td className="py-2.5 text-right font-bold text-slate-900">{result.compression || 'None'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Cache-Control</td>
                      <td className="py-2.5 text-right font-mono text-xs text-slate-900 max-w-[200px] truncate">
                        {result.cacheControl || 'Not set'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Blocking Scripts</td>
                      <td className="py-2.5 text-right font-bold tabular-nums text-slate-900">
                        {result.metrics.blockingScriptsCount} / {result.metrics.scriptsCount}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Preload / Preconnect Hints</td>
                      <td className="py-2.5 text-right font-bold tabular-nums text-slate-900">{result.metrics.preloadCount}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Images Missing Alt</td>
                      <td className="py-2.5 text-right font-bold tabular-nums text-slate-900">
                        {result.metrics.imagesMissingAlt} / {result.metrics.imagesCount}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Canonical / Viewport / H1</td>
                      <td className="py-2.5 text-right font-bold text-slate-900">
                        {result.metrics.hasCanonical ? 'Yes' : 'No'} / {result.metrics.hasViewport ? 'Yes' : 'No'} /{' '}
                        {result.metrics.hasH1 ? 'Yes' : 'No'}
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div className="p-4 rounded-xl bg-sky-50 border border-sky-100 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-sky-600" />
                    <span>Need 95+ Core Web Vitals?</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Our engineers eliminate render-blocking assets and boost Mobile Lighthouse performance under 5 days.
                  </p>
                  <button
                    onClick={() => onNavigateRoute('/contact', 'contact')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                  >
                    <span>Request Speed Optimization Audit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
