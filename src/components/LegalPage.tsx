import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, Mail, MapPin, Phone } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy-policy' | 'terms';
  onNavigateRoute: (routePath: string, sectionId?: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onNavigateRoute }) => {
  const isPrivacy = type === 'privacy-policy';

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-24">
      <div className="bg-slate-900 border-b border-slate-800 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <button
            onClick={() => onNavigateRoute('/', 'home')}
            className="inline-flex items-center gap-2 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
            {isPrivacy ? <ShieldCheck className="w-4 h-4 text-sky-400" /> : <FileText className="w-4 h-4 text-sky-400" />}
            <span>Netronomic Web Legal &amp; Compliance • Effective December 22, 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {isPrivacy
              ? 'Netronomic Web ("we," "our," or "us") operates https://netronomic.com. This page explains what information we collect when you contact us or use our website, and how we handle it.'
              : 'By requesting a quote or hiring Netronomic Web (https://netronomic.com), you agree to the following terms.'}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Effective Date: December 22, 2026</div>
              <p className="text-sm sm:text-base">
                Netronomic Web ("we," "our," or "us") operates https://netronomic.com. This page explains what information we collect when you contact us or use our website, and how we handle it.
              </p>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">1. Information We Collect</h2>
                <p className="text-sm sm:text-base">
                  When you submit a quote request, contact form, or message us directly, we may collect:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
                  <li>Your name</li>
                  <li>Email address and phone or WhatsApp number</li>
                  <li>Business name, website URL, and project details you choose to share</li>
                </ul>
                <p className="text-sm sm:text-base mt-2">
                  We may also receive basic technical data (such as browser type, device type, and pages visited) through standard hosting logs or analytics tools to keep the website working smoothly.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">2. How We Use Your Information</h2>
                <p className="text-sm sm:text-base">
                  We use your information only to:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
                  <li>Reply to your inquiries and prepare project quotes</li>
                  <li>Communicate with you about active web design, branding, writing, or SEO work</li>
                  <li>Improve website speed, security, and usability</li>
                </ul>
                <p className="text-sm sm:text-base mt-2">
                  We do not sell, rent, or trade your personal information to third parties.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">3. Third-Party Services</h2>
                <p className="text-sm sm:text-base">
                  Our website may link to external platforms such as WhatsApp or social media pages. Any information you share on those platforms is governed by their own privacy policies.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">4. Data Retention &amp; Your Rights</h2>
                <p className="text-sm sm:text-base">
                  We keep inquiry and project records only as long as needed to deliver our services or meet basic accounting requirements. You can ask us to update or delete your contact details at any time by emailing us.
                </p>
              </section>

              <section className="space-y-3 pt-4 border-t border-slate-100">
                <h2 className="text-xl font-extrabold text-slate-900">5. Contact Us</h2>
                <p className="text-sm sm:text-base">
                  If you have questions about this Privacy Policy, reach out to:
                </p>
                <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                  <li><strong>Brand:</strong> Netronomic Web</li>
                  <li><strong>Location:</strong> Lahore, Pakistan (Remote Worldwide)</li>
                  <li><strong>Email:</strong> <a href="mailto:daimdeveloper97@gmail.com" className="text-sky-600 hover:underline">daimdeveloper97@gmail.com</a></li>
                  <li><strong>Phone / WhatsApp:</strong> <a href="tel:+923020487103" className="text-sky-600 hover:underline">+92 302 0487103</a></li>
                </ul>
              </section>
            </>
          ) : (
            <>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Effective Date: December 22, 2026</div>
              <p className="text-sm sm:text-base">
                By requesting a quote or hiring Netronomic Web (https://netronomic.com), you agree to the following terms.
              </p>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">1. Scope of Services</h2>
                <p className="text-sm sm:text-base">
                  We provide website design and development, logo and poster design, blog writing, and SEO setup as agreed in writing before work begins. Any features or pages outside the agreed scope are quoted separately.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">2. Project Timeline &amp; Revisions</h2>
                <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
                  <li>Typical delivery timelines (such as 5–7 days for standard websites) begin once we receive the initial deposit and all required text, images, and brand assets from you.</li>
                  <li>Each project includes up to two rounds of reasonable design revisions before final handover.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">3. Payments</h2>
                <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
                  <li>Work starts after an agreed advance deposit (typically 30%–50%).</li>
                  <li>The remaining balance is due upon completion on a preview link, before final domain connection, hosting deployment, or source file transfer.</li>
                  <li>Deposits cover initial planning and design time and are non-refundable once work has started.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">4. Client Responsibilities &amp; Ownership</h2>
                <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
                  <li>You confirm that any text, logos, photos, or materials you send us belong to you or are licensed for your use.</li>
                  <li>Domains and hosting accounts should be registered in your own name so you keep full account control.</li>
                  <li>Once full payment is received, you own the final deliverables created specifically for your project (excluding third-party fonts, stock assets, or open-source libraries, which follow their own licenses).</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-extrabold text-slate-900">5. SEO &amp; Results Disclaimer</h2>
                <p className="text-sm sm:text-base">
                  We follow standard technical and on-page SEO practices to improve site structure and search visibility. Because search engine rankings depend on third-party algorithms and competition, specific rankings or traffic numbers are not guaranteed.
                </p>
              </section>

              <section className="space-y-3 pt-4 border-t border-slate-100">
                <h2 className="text-xl font-extrabold text-slate-900">6. Contact</h2>
                <p className="text-sm sm:text-base">
                  For questions about these terms, contact:
                </p>
                <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                  <li><strong>Brand:</strong> Netronomic Web</li>
                  <li><strong>Location:</strong> Lahore, Pakistan (Remote Worldwide)</li>
                  <li><strong>Email:</strong> <a href="mailto:daimdeveloper97@gmail.com" className="text-sky-600 hover:underline">daimdeveloper97@gmail.com</a></li>
                  <li><strong>Phone / WhatsApp:</strong> <a href="tel:+923020487103" className="text-sky-600 hover:underline">+92 302 0487103</a></li>
                </ul>
              </section>
            </>
          )}

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
            <div className="space-y-1.5">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Sector F-5, Islamabad, 44000, Pakistan &amp; Lahore, Pakistan</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a href="mailto:daimdeveloper97@gmail.com" className="flex items-center gap-1.5 hover:text-sky-600 font-medium transition-colors">
                  <Mail className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>daimdeveloper97@gmail.com</span>
                </a>
                <a href="tel:+923020487103" className="flex items-center gap-1.5 hover:text-sky-600 font-medium transition-colors">
                  <Phone className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>+92 302 0487103</span>
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <button
                onClick={() => onNavigateRoute('/contact', 'contact')}
                className="text-slate-700 font-bold hover:text-sky-600 cursor-pointer"
              >
                Contact Support
              </button>
              <button
                onClick={() => onNavigateRoute(isPrivacy ? '/terms' : '/privacy-policy')}
                className="text-sky-600 font-bold hover:underline cursor-pointer"
              >
                View {isPrivacy ? 'Terms of Service' : 'Privacy Policy'}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
