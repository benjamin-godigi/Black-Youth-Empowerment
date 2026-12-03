import React from 'react';
import { ArrowLeft, House } from '@phosphor-icons/react';
import { Link } from '../context/RouterContext';
import { siteConfig } from '../config/siteConfig';

export function NotFoundPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-20 sm:py-28 text-center space-y-6">
        <img
          src={siteConfig.assets.logoPath}
          alt="Black Youth Empowerment logo"
          width={80}
          height={80}
          className="h-20 w-20 rounded-full mx-auto object-cover border border-slate-200"
        />
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 tabular-nums">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900">
          This page could not be found.
        </h1>
        <p className="text-base sm:text-lg text-slate-700 max-w-xl mx-auto leading-relaxed">
          The link you opened may have moved. You can return to our home page, register interest for a young person, or contact Miss NY Shabalala directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 min-h-[48px]"
          >
            <House className="h-4 w-4" weight="fill" aria-hidden="true" />
            <ArrowLeft className="h-4 w-4" weight="bold" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/join"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-900 hover:bg-slate-50 min-h-[48px]"
          >
            Join Us
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-900 hover:bg-slate-50 min-h-[48px]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
