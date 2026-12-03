import React, { useState } from 'react';
import { Image as PhosphorImage } from '@phosphor-icons/react';

export function MediaFrame({
  src,
  alt,
  caption,
  demoLabel = 'SAMPLE VISUAL',
  aspectClass = 'aspect-[4/3]',
  eager = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  demoLabel?: string;
  aspectClass?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-slate-100`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-white to-sky-50 p-6 text-center">
            <PhosphorImage className="h-8 w-8 text-slate-500 mb-2" weight="duotone" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-700">{alt}</p>
          </div>
        )}

        {/* Subtle gradient scrim for legible label */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent"
          aria-hidden="true"
        />

        {demoLabel && (
          <span className="absolute top-3 left-3 rounded-md bg-slate-950/85 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase text-white border border-white/15">
            {demoLabel}
          </span>
        )}
      </div>

      {caption && (
        <figcaption className="bg-white px-4 py-3 text-xs sm:text-sm text-slate-600 border-t border-slate-200 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
