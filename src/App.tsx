import React, { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { DemoBanner } from './components/DemoBanner';
import { Header } from './components/Header';
import { LanguageBar } from './components/LanguageBar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { JoinPage } from './pages/JoinPage';
import { DonatePage } from './pages/DonatePage';
import { NewsGalleryPage } from './pages/NewsGalleryPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ChildSafeguardingPage } from './pages/ChildSafeguardingPage';
import { DemoVideoPage } from './pages/DemoVideoPage';
import { NotFoundPage } from './pages/NotFoundPage';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Black Youth Empowerment | Umlazi, Durban NPO',
    description:
      'Black Youth Empowerment in Umlazi (U Section), Durban guides and protects young people with love, discipline, respect, and practical skills.',
  },
  '/about': {
    title: 'About & Founder Message | Black Youth Empowerment',
    description:
      'Read Miss NY Shabalala’s message to the Umlazi community, our values of love, discipline, respect, confidence, and protection, and our promise to parents.',
  },
  '/what-we-do': {
    title: 'What We Do | Black Youth Empowerment Umlazi',
    description:
      'Safe spaces and mentorship, staying in school, practical skills and jobs, and youth leadership in Umlazi, U Section, Durban.',
  },
  '/get-involved': {
    title: 'Get Involved | Black Youth Empowerment Umlazi',
    description:
      'Join as a parent or youth, volunteer your skills, partner as a school, church or business, or support Black Youth Empowerment in Umlazi.',
  },
  '/join': {
    title: 'Join Us & Register Interest | Black Youth Empowerment',
    description:
      'Parents and guardians in Umlazi, Durban can register a young person’s interest in Black Youth Empowerment with POPIA parental consent.',
  },
  '/donate': {
    title: 'Support Our Youth & Donate | Black Youth Empowerment',
    description:
      'Support Black Youth Empowerment in Umlazi, Durban to keep youth mentorship and safe spaces accessible to local families.',
  },
  '/news-gallery': {
    title: 'News & Gallery | Black Youth Empowerment Umlazi',
    description:
      'Community updates and announcements from Black Youth Empowerment in Umlazi, U Section, Durban.',
  },
  '/contact': {
    title: 'Contact Miss NY Shabalala | Black Youth Empowerment',
    description:
      'Contact Black Youth Empowerment in Umlazi, U Section, Durban by phone (064 011 2941), WhatsApp, email, or online message.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy (POPIA Draft) | Black Youth Empowerment',
    description:
      'POPIA-aligned privacy policy draft for Black Youth Empowerment in Umlazi, Durban.',
  },
  '/child-safeguarding': {
    title: 'Child Safeguarding Policy (Draft) | Black Youth Empowerment',
    description:
      'Draft child safeguarding commitment for Black Youth Empowerment in Umlazi, Durban.',
  },
  '/demo': {
    title: 'Interactive Demo Walkthrough | Black Youth Empowerment',
    description:
      'Watch the 37-second captioned product demo showing how the Black Youth Empowerment website works and how it can be customized for launch.',
  },
};

function AppShell() {
  const { pathname } = useRouter();
  const { t } = useLanguage();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? {
      title: 'Page Not Found | Black Youth Empowerment',
      description: 'Return to Black Youth Empowerment in Umlazi, U Section, Durban.',
    };
    document.title = meta.title;
    const descTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descTag) {
      descTag.content = meta.description;
    }
  }, [pathname]);

  // Optional privacy-friendly cookie-free analytics (Plausible) via env
  useEffect(() => {
    const domain = (import.meta.env?.VITE_PLAUSIBLE_DOMAIN as string | undefined)?.trim();
    const src = (import.meta.env?.VITE_PLAUSIBLE_SRC as string | undefined)?.trim();
    if (!domain || !src) return;
    if (document.querySelector(`script[data-domain="${domain}"]`)) return;
    const script = document.createElement('script');
    script.defer = true;
    script.setAttribute('data-domain', domain);
    script.src = src;
    document.head.appendChild(script);
  }, []);

  const renderPage = () => {
    switch (pathname) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/what-we-do':
        return <WhatWeDoPage />;
      case '/get-involved':
        return <GetInvolvedPage />;
      case '/join':
        return <JoinPage />;
      case '/donate':
        return <DonatePage />;
      case '/news-gallery':
        return <NewsGalleryPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/child-safeguarding':
        return <ChildSafeguardingPage />;
      case '/demo':
      case '/demo-video':
      case '/walkthrough':
        return <DemoVideoPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-white focus:font-semibold"
      >
        {t.common.skipToContent}
      </a>

      <DemoBanner />
      <Header />

      <main id="main-content" className="flex-1">
        <LanguageBar />
        {renderPage()}
      </main>

      <Footer />
      <BackToTop />
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </LanguageProvider>
  );
}
