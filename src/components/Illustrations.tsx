import React from 'react';
import { Camera } from '@phosphor-icons/react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

/**
 * Hero focal composition pairing a labelled sample community learning room image
 * with the real Black Youth Empowerment circular badge.
 */
export function HeroCommunityArtwork() {
  return (
    <div className="relative flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-md overflow-hidden">
      <div className="absolute inset-0 watercolour-edge-wash pointer-events-none" aria-hidden="true" />

      <div className="relative">
        <MediaFrame
          src="/src/assets/images/hero_learning_space_1796277921011.jpg"
          alt="Warm golden-hour community learning room overlooking coastal hills representing safe youth mentorship spaces"
          demoLabel="SAMPLE VISUAL"
          aspectClass="aspect-[16/10]"
          eager
        />
      </div>

      {/* Real NPO Circular Badge */}
      <div className="relative mt-4 flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 w-full">
        <img
          src={siteConfig.assets.logoPath}
          alt="Black Youth Empowerment Durban - Umlazi badge showing five joyful children beneath a rainbow sunburst"
          width={64}
          height={64}
          className="h-14 w-14 rounded-full shrink-0 object-cover border border-slate-200"
        />
        <div className="min-w-0">
          <p className="font-display text-sm sm:text-base font-bold text-slate-900 leading-snug">
            {siteConfig.organizationName}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {siteConfig.contact.locationShort}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Respectful Photo-Slot Frame ready for real community photos once guardian consent is on file.
 */
export function CommunityPhotoSlot({
  title,
  caption,
  accentColor = 'rose',
}: {
  title: string;
  caption: string;
  accentColor?: 'rose' | 'amber' | 'emerald' | 'sky';
}) {
  const accentMap = {
    rose: 'from-rose-50 to-amber-50 border-rose-200/70',
    amber: 'from-amber-50 to-emerald-50 border-amber-200/70',
    emerald: 'from-emerald-50 to-sky-50 border-emerald-200/70',
    sky: 'from-sky-50 to-violet-50 border-sky-200/70',
  };

  return (
    <figure className={`rounded-2xl border bg-gradient-to-br ${accentMap[accentColor]} p-6 flex flex-col justify-between min-h-[220px]`}>
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
          <Camera className="h-4 w-4 text-slate-600" weight="duotone" aria-hidden="true" />
          <span>SAMPLE SLOT</span>
        </span>
        <img
          src={siteConfig.assets.logoPath}
          alt="Black Youth Empowerment crest"
          width={36}
          height={36}
          className="h-9 w-9 rounded-full object-cover border border-white shadow-sm"
        />
      </div>
      <div className="my-4">
        <p className="font-display text-lg font-bold text-slate-900">{title}</p>
        <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{caption}</p>
      </div>
      <figcaption className="text-xs text-slate-600 border-t border-slate-900/10 pt-3">
        Placeholder slot — ready for real community photography with written guardian consent.
      </figcaption>
    </figure>
  );
}
