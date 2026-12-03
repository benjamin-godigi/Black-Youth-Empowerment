import React from 'react';
import { Globe } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';

export function LanguageBar() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="border-b border-slate-100 bg-slate-50/75">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-1.5 flex items-center justify-between gap-2">
        <p className="text-xs sm:text-sm text-slate-600 truncate min-w-0">
          <span className="hidden sm:inline">{siteConfig.contact.locationShort}</span>
          <span className="sm:hidden">Umlazi U Sec</span>
          <span aria-hidden="true" className="mx-1.5 sm:mx-2 text-slate-400">·</span>
          <a href={siteConfig.contact.phoneHref} className="hover:text-slate-900 underline-offset-2 hover:underline whitespace-nowrap">
            {siteConfig.contact.phoneDisplay}
          </a>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          {language === 'zu' && (
            <span className="hidden md:inline text-xs text-slate-500">
              {t.common.zuluNotice}
            </span>
          )}
          <div
            className="inline-flex items-center gap-0.5 sm:gap-1 rounded-lg bg-slate-200/75 p-0.5"
            role="group"
            aria-label="Choose language"
          >
            <Globe className="h-3.5 w-3.5 text-slate-600 ml-1.5 sm:ml-2 mr-0.5" weight="duotone" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[30px] ${
                language === 'en'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="sm:hidden">EN</span>
              <span className="hidden sm:inline">English</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('zu')}
              aria-pressed={language === 'zu'}
              className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[30px] ${
                language === 'zu'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              isiZulu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
