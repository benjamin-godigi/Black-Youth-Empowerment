import React from 'react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 watercolour-divider-top">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-20 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.assets.logoPath}
                alt="Black Youth Empowerment logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover border border-slate-200 bg-white"
              />
              <div>
                <p className="font-display text-lg font-extrabold text-slate-900">
                  {siteConfig.organizationName}
                </p>
                <p className="text-sm text-slate-600">
                  {siteConfig.founder.role}: {siteConfig.founder.name}
                </p>
              </div>
            </div>

            <p className="font-display text-lg font-bold rainbow-gradient-text leading-snug max-w-md">
              “{t.footer.tagline}”
            </p>

            <div className="text-sm text-slate-700 space-y-1.5 pt-1">
              <p>{siteConfig.contact.locationFull}</p>
              <p>
                Phone / WhatsApp:{' '}
                <a href={siteConfig.contact.phoneHref} className="font-medium text-slate-900 underline underline-offset-2">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={siteConfig.contact.emailHref} className="font-medium text-slate-900 underline underline-offset-2">
                  {siteConfig.contact.email}
                </a>
              </p>
              {siteConfig.registration.npoNumber && (
                <p>NPO Registration: {siteConfig.registration.npoNumber}</p>
              )}
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-bold text-slate-900">{t.footer.quickLinks}</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/what-we-do" className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2">
                  {t.nav.whatWeDo}
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2">
                  {t.nav.getInvolved}
                </Link>
              </li>
              <li>
                <Link to="/join" className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2">
                  {t.nav.joinUs}
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2">
                  {t.nav.donate}
                </Link>
              </li>
              <li>
                <Link to="/news-gallery" className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2">
                  {t.nav.news}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Direct Channels */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-bold text-slate-900">{t.footer.safeguardingLinks}</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2"
                >
                  {t.footer.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link
                  to="/child-safeguarding"
                  className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2"
                >
                  {t.footer.childSafeguarding}
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2"
                >
                  {t.common.whatsappChat}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2"
                >
                  {t.common.openMap}
                </a>
              </li>
              {siteConfig.social.facebookUrl && (
                <li>
                  <a
                    href={siteConfig.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-slate-900 hover:underline underline-offset-2"
                  >
                    Facebook
                  </a>
                </li>
              )}
            </ul>

            <div className="pt-4">
              <div className="inline-flex rounded-lg bg-slate-200/75 p-1" role="group" aria-label="Footer language selector">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md min-h-[32px] ${
                    language === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('zu')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md min-h-[32px] ${
                    language === 'zu' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  isiZulu
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
          <p>{t.footer.rightsNote}</p>
          <p>Built with care for families in Umlazi, Durban.</p>
        </div>
      </div>
    </footer>
  );
}
