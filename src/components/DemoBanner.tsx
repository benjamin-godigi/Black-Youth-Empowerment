import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Tag, WhatsappLogo } from '@phosphor-icons/react';
import { Link } from '../context/RouterContext';

const DEMO_WHATSAPP_HREF =
  'https://wa.me/27664846986?text=Sawubona%2C%20I%20saw%20the%20Black%20Youth%20Empowerment%20website%20demo%20and%20would%20like%20to%20make%20it%20official.';

export function DemoBanner() {
  const prefersReduced = useReducedMotion();

  const inner = (
    <div className="bg-slate-950 text-white border-b border-slate-800">
      <div className="h-1 w-full rainbow-gradient-bar" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center justify-center rounded-md bg-amber-400 text-slate-950 p-1.5 shrink-0 mt-0.5 sm:mt-0">
            <Tag className="h-4 w-4" weight="fill" aria-hidden="true" />
          </span>
          <p className="text-xs sm:text-sm leading-snug text-slate-100">
            <strong className="font-bold text-amber-300">Custom Website Demo</strong> for Black Youth Empowerment —{' '}
            <span>
              Like what you see? This website can be yours for <strong className="text-white underline decoration-amber-400 underline-offset-2">under R1,000</strong>. Get in touch to make it official!{' '}
              <Link
                to="/demo"
                className="font-semibold text-amber-300 underline decoration-amber-400/70 underline-offset-2 hover:text-amber-200 whitespace-nowrap"
              >
                Watch demo video
              </Link>
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={DEMO_WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap min-h-[36px]"
          >
            <WhatsappLogo className="h-4 w-4 text-emerald-400" weight="fill" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );

  if (prefersReduced) return inner;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {inner}
    </motion.div>
  );
}
