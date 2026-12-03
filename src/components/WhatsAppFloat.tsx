import React from 'react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function WhatsAppFloat() {
  const { t } = useLanguage();

  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Black Youth Empowerment on WhatsApp"
      className="group fixed bottom-[68px] right-4 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white px-4 h-11 text-sm font-semibold shadow-lg transition-all duration-150 hover:scale-[1.03] whitespace-nowrap"
    >
      <WhatsappLogo
        className="h-5 w-5 shrink-0 transition-transform duration-150 group-hover:rotate-6"
        weight="fill"
        aria-hidden="true"
      />
      <span className="hidden sm:inline">{t.common.whatsappChat}</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
