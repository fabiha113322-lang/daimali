import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AboutUs } from './components/AboutUs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { PortfolioPage } from './components/PortfolioPage';
import { PortfolioDetail } from './components/PortfolioDetail';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactUs } from './components/ContactUs';
import { NetworkWebsites } from './components/NetworkWebsites';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { QuickQuoteModal } from './components/QuickQuoteModal';
import { BlogListing } from './components/BlogListing';
import { SingleBlog } from './components/SingleBlog';
import { AdminPanel } from './components/AdminPanel';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboardLoader } from './components/AdminDashboardLoader';
import { SitemapModal } from './components/SitemapModal';
import { MetaTagGenerator } from './components/MetaTagGenerator';
import { WebsiteSpeedTest } from './components/WebsiteSpeedTest';
import { LegalPage } from './components/LegalPage';
import { SiteLoader } from './components/SiteLoader';
import { CustomCursor } from './components/CustomCursor';
import { ServiceItem, PortfolioItem, BlogPost, BlogComment, BlogViewMode, PostStatus } from './types';
import { servicesData } from './data/agencyData';
import { getStoredBlogPosts, saveBlogPostsToStorage, normalizeStoredPosts, LEGACY_SLUG_REDIRECTS } from './data/blogData';
import { getStoredSiteConfig, saveSiteConfigToStorage, normalizeSiteConfigData, DEFAULT_SITE_CONFIG, DEFAULT_SITE_PAGES, SiteConfig } from './data/siteConfig';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from './lib/firebase';
import { applyHeadMeta } from './utils/metaTags';
import { isAuthenticatedAdmin, logoutAdmin } from './utils/auth';

export default function App() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => getStoredSiteConfig());
  const [posts, setPosts] = useState<BlogPost[]>(() => getStoredBlogPosts());

  useEffect(() => {
    // 1. Sync Site Config with Firebase
    const configRef = doc(db, 'settings', 'main');
    const unsubConfig = onSnapshot(
      configRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const normalized = normalizeSiteConfigData(docSnap.data());
          setSiteConfig(normalized);
          saveSiteConfigToStorage(normalized);
        } else {
          setDoc(configRef, getStoredSiteConfig()).catch((e) => console.warn('Init config error', e));
        }
      },
      (err) => {
        console.warn('Config snapshot error:', err);
      }
    );

    // 2. Sync Blog Posts with Firebase & Netronomic Web API backend
    const postsRef = doc(db, 'settings', 'posts');
    const unsubPosts = onSnapshot(
      postsRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data().posts || [];
          if (Array.isArray(data) && data.length > 0) {
            const cleanPosts = normalizeStoredPosts(data as BlogPost[]);
            setPosts(cleanPosts);
            saveBlogPostsToStorage(cleanPosts);
          }
        } else {
          setDoc(postsRef, { posts: getStoredBlogPosts() }).catch((e) => console.warn('Init posts error', e));
        }
      },
      (err) => {
        console.warn('Posts snapshot error:', err);
      }
    );

    // Also fetch posts from local Netronomic Web backend database (/api/posts)
    fetch('/api/posts')
      .then((res) => (res.ok ? res.json() : null))
      .then((apiPosts) => {
        if (Array.isArray(apiPosts) && apiPosts.length > 0) {
          setPosts((prev) => {
            const map = new Map<string, BlogPost>();
            normalizeStoredPosts(prev).forEach((p) => map.set(p.slug || p.id, p));
            normalizeStoredPosts(apiPosts as BlogPost[]).forEach((p) => {
              const normalizedPost: BlogPost = {
                ...p,
                category: p.category || p.categories?.[0] || 'SEO & Growth',
                excerpt: p.excerpt || p.seoDescription || p.metaDescription || '',
                publishedAt: p.publishedAt || p.publishDate || '2026-09-24',
                readingTime: p.readingTime || '5 min read',
              };
              map.set(normalizedPost.slug || normalizedPost.id, normalizedPost);
            });
            const merged = Array.from(map.values());
            saveBlogPostsToStorage(merged);
            return merged;
          });
        }
      })
      .catch((err) => console.warn('API posts fetch error:', err));

    return () => {
      unsubConfig();
      unsubPosts();
    };
  }, []);

  const handleSaveSiteConfig = async (newConfig: SiteConfig) => {
    setSiteConfig(newConfig);
    saveSiteConfigToStorage(newConfig);
    try {
      await setDoc(doc(db, 'settings', 'main'), newConfig);
    } catch (err) {
      console.error('Error saving config to Firebase', err);
    }
  };

  const syncPostsToFirebase = async (newPosts: any[]) => {
    try {
      await setDoc(doc(db, 'settings', 'posts'), { posts: newPosts });
    } catch (err) {
      console.error('Error saving posts to Firebase', err);
    }
  };

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [preselectedServiceTitle, setPreselectedServiceTitle] = useState<string>('Website Design & Development');

  // Blog & Active Route State
  const [blogView, setBlogView] = useState<BlogViewMode>('main');
  const [activeRoute, setActiveRoute] = useState<string>('/');
  const [selectedPostSlug, setSelectedPostSlug] = useState<string>('');
  const [sitemapOpen, setSitemapOpen] = useState<boolean>(false);
  const [isAdminDashboardLoading, setIsAdminDashboardLoading] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => isAuthenticatedAdmin());
  const [showInitialLoader, setShowInitialLoader] = useState<boolean>(() => !sessionStorage.getItem('netronomic_loaded_once'));

  // Handle per-route SEO meta tags, canonical links, OG & Twitter cards
  useEffect(() => {
    if (blogView === 'single-blog') {
      // Handled dynamically by SingleBlog
    } else if (blogView === 'portfolio-detail' && selectedPortfolio) {
      applyHeadMeta({
        title: `${selectedPortfolio.title} | Netronomic Web Portfolio`,
        description: selectedPortfolio.description,
        keywords: (selectedPortfolio.tags || []).join(', '),
        ogImage: selectedPortfolio.image || siteConfig.seo?.defaultOgImage || 'https://netronomic.com/og-image.jpg',
        ogType: 'website',
        canonicalUrl: `https://netronomic.com/portfolio/${selectedPortfolio.id}`,
        googleSiteVerification: siteConfig.seo?.googleSiteVerification || '9gPZPSwVUz7Jjjye5NZnulP-ay_H19A3-r3r0r3hEYQ',
        allowIndexing: siteConfig.seo?.allowIndexing ?? true,
        headerScripts: siteConfig.seo?.headerScripts,
        faviconUrl: siteConfig.logo?.faviconUrl || siteConfig.logo?.customLogoUrl || '/favicon.svg'
      });
    } else {
      const targetSlug =
        blogView === 'blog-list'
          ? '/blog'
          : blogView === 'portfolio-list'
            ? '/portfolio'
            : blogView === 'meta-tag-generator'
              ? '/free-tools'
              : blogView === 'speed-test'
                ? '/tools/website-speed-test'
                : blogView === 'privacy-policy'
                  ? '/privacy-policy'
                  : blogView === 'terms'
                    ? '/terms'
                    : ['/about', '/services', '/portfolio', '/pricing', '/contact'].includes(activeRoute)
                      ? activeRoute
                      : '/';

      const pageConfig =
        siteConfig.pages?.find((p) => p.slug === targetSlug) ||
        DEFAULT_SITE_PAGES.find((p) => p.slug === targetSlug) ||
        siteConfig.pages?.find((p) => p.slug === '/') ||
        DEFAULT_SITE_PAGES[0];

      const pageTitle = pageConfig?.metaTitle || 'Netronomic Web | Web Design, Branding, Blog Writing & SEO';
      const pageDesc =
        pageConfig?.metaDescription ||
        'Built for growing small businesses—Netronomic Web provides Website Design & Development, Logo & Poster Design, Blog Writing, and Technical & On-Page SEO.';
      const pageKeywords = pageConfig?.secondaryKeywords
        ? `${pageConfig.focusKeyword ? pageConfig.focusKeyword + ', ' : ''}${pageConfig.secondaryKeywords}`
        : 'website design and development, logo and poster design, blog writing, technical SEO, Netronomic Web';
      const pageOgImage = pageConfig?.ogImage || siteConfig.seo?.defaultOgImage || 'https://netronomic.com/og-image.jpg';
      const canonicalUrl = `https://netronomic.com${targetSlug === '/' ? '/' : targetSlug}`;

      applyHeadMeta({
        title: pageTitle,
        description: pageDesc,
        keywords: pageKeywords,
        ogImage: pageOgImage,
        ogType: 'website',
        canonicalUrl,
        googleSiteVerification: siteConfig.seo?.googleSiteVerification || '9gPZPSwVUz7Jjjye5NZnulP-ay_H19A3-r3r0r3hEYQ',
        customSchema: targetSlug === '/' ? pageConfig?.customSchema : undefined,
        allowIndexing: blogView === 'site-admin' || blogView === 'blog-admin' ? false : (siteConfig.seo?.allowIndexing ?? true),
        headerScripts: siteConfig.seo?.headerScripts,
        faviconUrl: siteConfig.logo?.faviconUrl || siteConfig.logo?.customLogoUrl || '/favicon.svg'
      });
    }

    const activeFavicon = siteConfig.logo?.faviconUrl || siteConfig.logo?.customLogoUrl || '/favicon.svg';
    if (activeFavicon) {
      const iconLinks = document.querySelectorAll("link[rel*='icon']");
      iconLinks.forEach((el) => {
        (el as HTMLLinkElement).href = activeFavicon;
      });
    }
  }, [blogView, activeRoute, selectedPortfolio, siteConfig.pages, siteConfig.seo, siteConfig.logo?.customLogoUrl, siteConfig.logo?.faviconUrl]);

  useEffect(() => {
    const scrollToSectionId = (sectionId: string) => {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    };

    const handleRouteCheck = () => {
      const path = (window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/');
      const hash = window.location.hash.toLowerCase();

      if (path === '/admin' || path === '/dashboard' || path === '/cms' || hash === '#admin') {
        if (hash === '#admin') {
          window.history.replaceState(null, '', '/admin');
        }
        setBlogView('site-admin');
        setActiveRoute('/admin');
        setIsAdminDashboardLoading(false);
      } else if (path.startsWith('/blog/')) {
        const rawSlug = decodeURIComponent((window.location.pathname.replace(/^\/blog\//i, '') || '').replace(/^\/+|\/+$/g, ''));
        const redirectSlug = LEGACY_SLUG_REDIRECTS[rawSlug] || LEGACY_SLUG_REDIRECTS[rawSlug.toLowerCase()];
        const resolvedSlug = redirectSlug || rawSlug;
        if (redirectSlug) {
          window.history.replaceState(null, '', `/blog/${resolvedSlug}`);
        }
        setSelectedPostSlug(resolvedSlug);
        setBlogView('single-blog');
        setActiveRoute(`/blog/${resolvedSlug}`);
      } else if (path === '/blog') {
        setBlogView('blog-list');
        setActiveRoute('/blog');
      } else if (path.startsWith('/portfolio/')) {
        const idOrSlug = path.replace('/portfolio/', '').replace(/^\/+|\/+$/g, '');
        const match = (siteConfig.portfolio || []).find(
          (item) => item.id.toLowerCase() === idOrSlug || (item.slug && item.slug.toLowerCase() === idOrSlug)
        );
        if (match) {
          setSelectedPortfolio(match);
          setBlogView('portfolio-detail');
          setActiveRoute(path);
        } else {
          setBlogView('portfolio-list');
          setActiveRoute('/portfolio');
        }
      } else if (path === '/portfolio') {
        setBlogView('portfolio-list');
        setActiveRoute('/portfolio');
      } else if (path === '/tools/website-speed-test') {
        setBlogView('speed-test');
        setActiveRoute('/tools/website-speed-test');
      } else if (
        path === '/free-tools' ||
        path === '/seo-tools' ||
        path === '/free-meta-title-generator' ||
        path === '/tools/meta-title-description-generator' ||
        path.startsWith('/tools/')
      ) {
        setBlogView('meta-tag-generator');
        setActiveRoute(path);
      } else if (path === '/privacy-policy' || path === '/privacy') {
        setBlogView('privacy-policy');
        setActiveRoute('/privacy-policy');
      } else if (path === '/terms' || path === '/terms-of-service') {
        setBlogView('terms');
        setActiveRoute('/terms');
      } else if (path.startsWith('/service/')) {
        const svcSlug = path.replace('/service/', '');
        const allServices = siteConfig.services || servicesData;
        const matched =
          allServices.find((s) => s.id.toLowerCase() === svcSlug) ||
          (svcSlug.includes('speed') || svcSlug.includes('schema') || svcSlug.includes('meta') || svcSlug.includes('business') || svcSlug.includes('local') || svcSlug.includes('seo')
            ? allServices.find((s) => s.id === 'seo-services')
            : svcSlug.includes('logo') || svcSlug.includes('poster') || svcSlug.includes('brand')
              ? allServices.find((s) => s.id === 'logo-poster-design')
              : svcSlug.includes('blog') || svcSlug.includes('writing') || svcSlug.includes('content')
                ? allServices.find((s) => s.id === 'blog-writing')
                : allServices.find((s) => s.id === 'website-design')) ||
          allServices[0];
        setBlogView('main');
        setActiveRoute('/services');
        if (matched) setSelectedService(matched);
        scrollToSectionId('services');
      } else if (path === '/about' || path === '/services' || path === '/pricing' || path === '/contact') {
        setBlogView('main');
        setActiveRoute(path);
        scrollToSectionId(path.slice(1));
      } else {
        setBlogView('main');
        setActiveRoute('/');
      }
    };

    handleRouteCheck();
    window.addEventListener('popstate', handleRouteCheck);
    window.addEventListener('hashchange', handleRouteCheck);
    return () => {
      window.removeEventListener('popstate', handleRouteCheck);
      window.removeEventListener('hashchange', handleRouteCheck);
    };
  }, [siteConfig.portfolio, siteConfig.services]);

  const handleNavigateRoute = (routePath: string, sectionId?: string) => {
    const normalized = routePath.toLowerCase().replace(/\/+$/, '') || '/';
    if (normalized === '/blog') {
      setBlogView('blog-list');
      setActiveRoute('/blog');
      window.history.pushState(null, '', '/blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (normalized === '/portfolio' && !sectionId) {
      setBlogView('portfolio-list');
      setActiveRoute('/portfolio');
      window.history.pushState(null, '', '/portfolio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (normalized === '/tools/website-speed-test') {
      setBlogView('speed-test');
      setActiveRoute('/tools/website-speed-test');
      window.history.pushState(null, '', '/tools/website-speed-test');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (
      normalized === '/free-tools' ||
      normalized === '/seo-tools' ||
      normalized === '/tools/meta-title-description-generator' ||
      normalized.startsWith('/tools/')
    ) {
      setBlogView('meta-tag-generator');
      setActiveRoute(normalized);
      window.history.pushState(null, '', normalized);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (normalized === '/privacy-policy' || normalized === '/privacy') {
      setBlogView('privacy-policy');
      setActiveRoute('/privacy-policy');
      window.history.pushState(null, '', '/privacy-policy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (normalized === '/terms' || normalized === '/terms-of-service') {
      setBlogView('terms');
      setActiveRoute('/terms');
      window.history.pushState(null, '', '/terms');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const wasNonMain = blogView !== 'main';
    setBlogView('main');
    setActiveRoute(normalized);
    if (window.location.pathname.toLowerCase().replace(/\/+$/, '') !== normalized.replace(/\/$/, '')) {
      window.history.pushState(null, '', normalized);
    }
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, wasNonMain ? 150 : 20);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateView = (view: BlogViewMode) => {
    setBlogView(view);
    if (view === 'site-admin' || view === 'blog-admin') {
      setActiveRoute('/admin');
      window.history.pushState(null, '', '/admin');
      setIsAdminDashboardLoading(false);
    } else if (view === 'blog-list') {
      setActiveRoute('/blog');
      window.history.pushState(null, '', '/blog');
    } else if (view === 'portfolio-list') {
      setActiveRoute('/portfolio');
      window.history.pushState(null, '', '/portfolio');
    } else if (view === 'meta-tag-generator') {
      setActiveRoute('/free-tools');
      window.history.pushState(null, '', '/free-tools');
    } else if (view === 'speed-test') {
      setActiveRoute('/tools/website-speed-test');
      window.history.pushState(null, '', '/tools/website-speed-test');
    } else if (view === 'privacy-policy') {
      setActiveRoute('/privacy-policy');
      window.history.pushState(null, '', '/privacy-policy');
    } else if (view === 'terms') {
      setActiveRoute('/terms');
      window.history.pushState(null, '', '/terms');
    } else if (view === 'main') {
      setActiveRoute('/');
      if (window.location.pathname !== '/' || window.location.hash === '#admin') {
        window.history.pushState(null, '', '/');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetSiteConfig = async () => {
    setSiteConfig(DEFAULT_SITE_CONFIG);
    saveSiteConfigToStorage(DEFAULT_SITE_CONFIG);
    try {
      await setDoc(doc(db, 'settings', 'main'), DEFAULT_SITE_CONFIG);
    } catch (err) {
      console.error('Error resetting config to Firebase', err);
    }
  };

  // Sync state changes with localStorage, /api/posts and Firebase
  const handleSavePost = async (updatedPost: BlogPost) => {
    const existingIndex = posts.findIndex((p) => p.id === updatedPost.id);
    let newPosts: BlogPost[];
    if (existingIndex >= 0) {
      newPosts = [...posts];
      newPosts[existingIndex] = updatedPost;
    } else {
      newPosts = [updatedPost, ...posts];
    }
    setPosts(newPosts);
    saveBlogPostsToStorage(newPosts);
    syncPostsToFirebase(newPosts);

    // Save to Netronomic Web API backend
    try {
      const isNew = existingIndex < 0;
      const url = isNew ? '/api/posts' : `/api/posts/${updatedPost.id}`;
      const method = isNew ? 'POST' : 'PUT';
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPost)
      });
    } catch (e) {
      console.error('Failed to sync post to backend API', e);
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (confirm('Are you sure you want to delete this blog post?')) {
      const newPosts = posts.filter((p) => p.id !== postId);
      setPosts(newPosts);
      saveBlogPostsToStorage(newPosts);
      syncPostsToFirebase(newPosts);

      try {
        await fetch(`/api/posts/${postId}`, { method: 'DELETE' });
      } catch (e) {
        console.error('Failed to delete post from backend API', e);
      }
    }
  };

  const handleToggleStatus = (postId: string, status: PostStatus) => {
    const newPosts = posts.map((p) => (p.id === postId ? { ...p, status } : p));
    setPosts(newPosts);
    saveBlogPostsToStorage(newPosts);
    syncPostsToFirebase(newPosts);
  };

  const handleAddComment = (postId: string, comment: BlogComment) => {
    const newPosts = posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...(p.comments || []), comment]
        };
      }
      return p;
    });
    setPosts(newPosts);
    saveBlogPostsToStorage(newPosts);
    syncPostsToFirebase(newPosts);
  };

  const activeSinglePost = posts.find((p) => p.slug === selectedPostSlug) || posts[0];

  const handleOpenQuote = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedServiceTitle(serviceTitle);
    }
    setQuoteModalOpen(true);
  };

  const handleScrollToContactWithService = (serviceTitle: string) => {
    setPreselectedServiceTitle(serviceTitle);
    if (blogView !== 'main') {
      setBlogView('main');
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        setQuoteModalOpen(true);
      }
    }
  };

  const handleAddInquiry = (inquiryData: { name: string; email: string; phone: string; service: string; budget: string; message: string }) => {
    const newInquiry = {
      id: `inq-${Date.now()}`,
      ...inquiryData,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'new' as const
    };
    const updatedInquiries = [newInquiry, ...(siteConfig.inquiries || [])];
    const newConfig = { ...siteConfig, inquiries: updatedInquiries };
    setSiteConfig(newConfig);
    saveSiteConfigToStorage(newConfig);
  };

  const homePageConfig = siteConfig.pages?.find((p) => p.slug === '/');
  const homeSections = homePageConfig?.sections || [];
  const isSectionVisible = (secId: string) => {
    const sec = homeSections.find((s) => s.id === secId);
    return sec ? sec.visible : true;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-sky-500 selection:text-white">
      {/* Initial Website Opening Animated Screen */}
      <AnimatePresence>
        {showInitialLoader && (
          <SiteLoader
            siteConfig={siteConfig}
            onFinish={() => {
              sessionStorage.setItem('netronomic_loaded_once', 'true');
              setShowInitialLoader(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Sticky Header Nav (Only on frontend & blog pages) */}
      {blogView !== 'site-admin' && blogView !== 'blog-admin' && (
        <Navbar
          onOpenQuote={handleOpenQuote}
          currentView={blogView}
          siteConfig={siteConfig}
          onNavigate={handleNavigateView}
          onNavigateRoute={handleNavigateRoute}
        />
      )}

      {/* Portfolio List View */}
      {blogView === 'portfolio-list' && (
        <main>
          <PortfolioPage
            items={siteConfig.portfolio || []}
            onSelectPortfolio={(item) => {
              setSelectedPortfolio(item);
              setBlogView('portfolio-detail');
              setActiveRoute(`/portfolio/${item.id}`);
              window.history.pushState(null, '', `/portfolio/${item.id}`);
              window.scrollTo(0, 0);
            }}
          />
        </main>
      )}

      {/* Portfolio Detail View */}
      {blogView === 'portfolio-detail' && selectedPortfolio && (
        <main>
          <PortfolioDetail
            item={selectedPortfolio}
            allItems={siteConfig.portfolio || []}
            onBack={() => {
              setBlogView('portfolio-list');
              setActiveRoute('/portfolio');
              window.history.pushState(null, '', '/portfolio');
              window.scrollTo(0, 0);
            }}
            onSelectPortfolio={(item) => {
              setSelectedPortfolio(item);
              setActiveRoute(`/portfolio/${item.id}`);
              window.history.pushState(null, '', `/portfolio/${item.id}`);
              window.scrollTo(0, 0);
            }}
          />
        </main>
      )}

      {/* View Switcher: Main Landing Page vs Blog Pages vs Full Site Admin */}
      {blogView === 'main' && (
        <main>
          {/* 1. Hero Section (Home) */}
          {isSectionVisible('sec-hero') && (
            <Hero
              siteConfig={siteConfig}
              onGetStarted={() => handleOpenQuote('Website Design & Development')}
              onExploreServices={() => {
                handleNavigateRoute('/services', 'services');
              }}
            />
          )}

          {/* 2. About Us */}
          {isSectionVisible('sec-about') && <AboutUs />}

          {/* 3. Our Services */}
          {isSectionVisible('sec-services') && (
            <Services
              onSelectService={(service) => setSelectedService(service)}
              onRequestQuoteForService={(title) => handleScrollToContactWithService(title)}
            />
          )}

          {/* 3.5 Why Choose Us */}
          {isSectionVisible('sec-why') && <WhyChooseUs />}

          {/* 4. Our Process */}
          {isSectionVisible('sec-process') && <Process />}

          {/* 5. Portfolio */}
          {isSectionVisible('sec-portfolio') && (
            <Portfolio
              items={siteConfig.portfolio || []}
              siteConfig={siteConfig}
              onSelectPortfolio={(item) => {
                setSelectedPortfolio(item);
                setBlogView('portfolio-detail');
                setActiveRoute(`/portfolio/${item.id}`);
                window.history.pushState(null, '', `/portfolio/${item.id}`);
                window.scrollTo(0, 0);
              }}
              onViewAll={() => {
                setBlogView('portfolio-list');
                setActiveRoute('/portfolio');
                window.history.pushState(null, '', '/portfolio');
                window.scrollTo(0, 0);
              }}
            />
          )}

          {/* 6. Pricing */}
          {isSectionVisible('sec-pricing') && (
            <Pricing onSelectPlan={(planName) => handleScrollToContactWithService(planName)} />
          )}

          {/* 7. Testimonials */}
          {isSectionVisible('sec-testimonials') && <Testimonials />}

          {/* 8. Frequently Asked Questions */}
          {isSectionVisible('sec-faq') && <FAQ />}

          {/* 9. Contact Us */}
          {isSectionVisible('sec-contact') && (
            <ContactUs
              preselectedService={preselectedServiceTitle}
              siteConfig={siteConfig}
              onAddInquiry={handleAddInquiry}
            />
          )}
        </main>
      )}

      {/* NETRONOMIC WEB BLOG LISTING PAGE */}
      {blogView === 'blog-list' && (
        <main>
          <BlogListing
            posts={posts}
            onSelectPost={(slug) => {
              const target = LEGACY_SLUG_REDIRECTS[slug] || slug;
              setSelectedPostSlug(target);
              setBlogView('single-blog');
              window.history.pushState(null, '', `/blog/${target}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAdmin={() => handleNavigateView('site-admin')}
            onOpenSitemap={() => setSitemapOpen(true)}
          />
        </main>
      )}

      {/* FREE META TAG GENERATOR VIEW */}
      {blogView === 'meta-tag-generator' && (
        <main>
          <MetaTagGenerator onNavigateRoute={handleNavigateRoute} />
        </main>
      )}

      {/* WEBSITE SPEED TEST VIEW */}
      {blogView === 'speed-test' && (
        <main>
          <WebsiteSpeedTest onNavigateRoute={handleNavigateRoute} />
        </main>
      )}

      {/* PRIVACY POLICY & TERMS OF SERVICE VIEWS */}
      {(blogView === 'privacy-policy' || blogView === 'terms') && (
        <main>
          <LegalPage type={blogView} onNavigateRoute={handleNavigateRoute} />
        </main>
      )}

      {/* NETRONOMIC SINGLE BLOG ARTICLE VIEW */}
      {blogView === 'single-blog' && activeSinglePost && (
        <SingleBlog
          post={activeSinglePost}
          allPosts={posts}
          onBack={() => {
            setBlogView('blog-list');
            window.history.pushState(null, '', '/blog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectPost={(slug) => {
            setSelectedPostSlug(slug);
            window.history.pushState(null, '', `/blog/${slug}`);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onAddComment={handleAddComment}
          onNavigateHome={() => handleNavigateView('main')}
          onSelectCategory={() => {
            setBlogView('blog-list');
            window.history.pushState(null, '', '/blog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* ADMIN PORTAL (PROTECTED WITH NETRONOMIC GUTENBERG STUDIO) */}
      {(blogView === 'blog-admin' || blogView === 'site-admin') && (
        !isAdminAuthenticated ? (
          <AdminLogin
            brandName={siteConfig?.logo?.brandName || 'Netronomic Web'}
            onLoginSuccess={() => {
              setIsAdminAuthenticated(true);
              setIsAdminDashboardLoading(true);
            }}
            onBackToSite={() => handleNavigateView('main')}
          />
        ) : isAdminDashboardLoading ? (
          <AdminDashboardLoader
            siteConfig={siteConfig}
            onFinish={() => setIsAdminDashboardLoading(false)}
          />
        ) : (
          <AdminPanel
            siteConfig={siteConfig}
            onSaveSiteConfig={handleSaveSiteConfig}
            onResetSiteConfig={handleResetSiteConfig}
            posts={posts}
            onSavePost={handleSavePost}
            onDeletePost={handleDeletePost}
            onToggleStatus={handleToggleStatus}
            onExitAdmin={() => {
              setIsAdminDashboardLoading(false);
              handleNavigateView('main');
            }}
            onLogout={() => {
              logoutAdmin();
              setIsAdminAuthenticated(false);
              setIsAdminDashboardLoading(false);
              handleNavigateView('main');
            }}
            onOpenSitemap={() => setSitemapOpen(true)}
          />
        )
      )}

      {/* Footer (Only on public site and blog pages) */}
      {blogView !== 'site-admin' && blogView !== 'blog-admin' && (
        <Footer
          onOpenQuote={handleOpenQuote}
          siteConfig={siteConfig}
          onNavigate={handleNavigateView}
          onNavigateRoute={handleNavigateRoute}
        />
      )}



      {/* Modals */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(title) => handleScrollToContactWithService(title)}
      />

      <QuickQuoteModal
        siteConfig={siteConfig}
        isOpen={quoteModalOpen}
        initialService={preselectedServiceTitle}
        onClose={() => setQuoteModalOpen(false)}
      />

      <SitemapModal
        isOpen={sitemapOpen}
        onClose={() => setSitemapOpen(false)}
        posts={posts}
      />

      {/* Modern Custom Cursor System */}
      <CustomCursor primaryColor={siteConfig.primaryColorHex || '#0ea5e9'} />
    </div>
  );
}
