import React from 'react';
import { Newspaper, ShieldCheck } from '@phosphor-icons/react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { CommunityPhotoSlot } from '../components/Illustrations';
import { AnimatedHeadline } from '../components/MotionPrimitives';

export function NewsGalleryPage() {
  const { language } = useLanguage();

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <Newspaper className="h-4 w-4" weight="duotone" aria-hidden="true" />
            <span>Community Updates</span>
          </p>
          <AnimatedHeadline
            text={language === 'zu' ? 'Izindaba Nezithombe' : 'News & Gallery'}
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-3 max-w-3xl"
          />
          <p className="mt-4 text-lg text-slate-700 max-w-2xl leading-relaxed">
            Announcements, community letters, and future verified photos from our work in Umlazi U Section.
          </p>

          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 max-w-2xl flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5" weight="duotone" aria-hidden="true" />
            <p className="text-sm sm:text-base text-emerald-950 leading-relaxed">
              <strong>Child Safeguarding Promise:</strong> No child’s photo or name is ever published on this website or social media without written parent or legal guardian consent.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <div className="space-y-8">
          {siteConfig.newsAndUpdates.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {language === 'zu' ? item.titleZu : item.titleEn}
                </h2>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  {language === 'zu' ? item.summaryZu : item.summaryEn}
                </p>
              </div>
              {item.imageSrc && (
                <div className="lg:col-span-5">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt || item.titleEn}
                    className="w-full h-auto max-h-[380px] object-contain rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
              )}
            </article>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Community Gallery Slots
            </h2>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              SAMPLE LAYOUT
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CommunityPhotoSlot
              title="Umlazi U Section Gatherings"
              caption="Space reserved for verified photos of community mentorship sessions."
              accentColor="rose"
            />
            <CommunityPhotoSlot
              title="Parent & Community Meetings"
              caption="Space reserved for parents, elders, and partners coming together for our youth."
              accentColor="amber"
            />
            <CommunityPhotoSlot
              title="Skills & Leadership Workshops"
              caption="Space reserved for practical skills and career readiness activities."
              accentColor="emerald"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
