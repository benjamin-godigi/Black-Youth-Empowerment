import React, { useEffect, useState } from 'react';
import { ArrowRight, House, List, X } from '@phosphor-icons/react';
import { Link, useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, navigate } = useRouter();
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const navItems = [
    { to: '/about', label: t.nav.about },
    { to: '/what-we-do', label: t.nav.whatWeDo },
    { to: '/get-involved', label: t.nav.getInvolved },
    { to: '/news-gallery', label: t.nav.news },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_12px_rgba(15,23,42,0.04)]">
      <div className="h-0.5 w-full rainbow-gradient-bar" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={handleHomeClick}
          className="group flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-offset-4"
        >
          <img
            src={siteConfig.assets.logoPath}
            alt="Black Youth Empowerment logo"
            width={38}
            height={38}
            className="h-9 w-9 rounded-full object-cover border border-slate-200 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-sm sm:text-lg font-extrabold tracking-tight">
            {siteConfig.organizationName}
          </span>
        </a>

        {/* Zone 2: Navigation Links including animated Phosphor Home button */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5">
          <a
            href="/"
            onClick={handleHomeClick}
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`group inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-lg transition-colors duration-150 ${
              pathname === '/'
                ? 'bg-slate-900 text-white font-semibold'
                : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <House
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110"
              weight={pathname === '/' ? 'fill' : 'duotone'}
              aria-hidden="true"
            />
            <span>{t.nav.home}</span>
          </a>

          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`link-underline-animate text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 ${
                  active
                    ? 'text-slate-900 font-bold border-b-2 border-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Home & Menu buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/"
            onClick={handleHomeClick}
            aria-label={t.nav.home}
            className={`lg:hidden group inline-flex items-center justify-center rounded-lg border min-h-[42px] min-w-[42px] px-2 transition-colors ${
              pathname === '/'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <House
              className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
              weight={pathname === '/' ? 'fill' : 'duotone'}
              aria-hidden="true"
            />
          </a>

          <Link
            to="/join"
            className="group hidden sm:inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-all duration-150 whitespace-nowrap shrink-0 min-h-[40px] shadow-sm"
          >
            <span>{t.nav.joinUs}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              weight="bold"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? t.common.menuClose : t.common.menuOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 min-h-[42px] min-w-[42px] px-2"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" weight="bold" aria-hidden="true" />
            ) : (
              <List className="h-5 w-5" weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-4 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <a
              href="/"
              onClick={handleHomeClick}
              className={`rounded-lg px-3 py-2.5 text-base font-medium min-h-[44px] flex items-center gap-2.5 ${
                pathname === '/' ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <House className="h-5 w-5" weight={pathname === '/' ? 'fill' : 'duotone'} aria-hidden="true" />
              <span>{t.nav.home}</span>
            </a>
            {navItems.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium min-h-[44px] flex items-center ${
                    active ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <Link
              to="/join"
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white min-h-[44px] text-center"
            >
              {t.nav.joinUs}
            </Link>
            <Link
              to="/donate"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 min-h-[44px] text-center"
            >
              {t.nav.donate}
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="text-sm text-slate-600">Language / Ulimi</span>
            <div className="inline-flex rounded-lg bg-slate-100 p-1" role="group" aria-label="Language selection">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[36px] ${
                  language === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('zu')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[36px] ${
                  language === 'zu' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                isiZulu
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
