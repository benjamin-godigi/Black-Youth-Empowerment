import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Crown,
  GraduationCap,
  ShieldCheck,
} from '@phosphor-icons/react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedHeadline, RevealBlock } from '../components/MotionPrimitives';
import { MediaFrame } from '../components/MediaFrame';

export function WhatWeDoPage() {
  const { t, language } = useLanguage();

  const pillars = [
    {
      num: '01',
      title: t.pillars.safeSpaces.title,
      desc: t.pillars.safeSpaces.fullDesc,
      barColor: 'bg-rose-600',
      iconColor: 'text-rose-600 bg-rose-50',
      Icon: ShieldCheck,
    },
    {
      num: '02',
      title: t.pillars.school.title,
      desc: t.pillars.school.fullDesc,
      barColor: 'bg-amber-500',
      iconColor: 'text-amber-600 bg-amber-50',
      Icon: GraduationCap,
    },
    {
      num: '03',
      title: t.pillars.skills.title,
      desc: t.pillars.skills.fullDesc,
      barColor: 'bg-emerald-600',
      iconColor: 'text-emerald-600 bg-emerald-50',
      Icon: Briefcase,
    },
    {
      num: '04',
      title: t.pillars.leadership.title,
      desc: t.pillars.leadership.fullDesc,
      barColor: 'bg-sky-600',
      iconColor: 'text-sky-600 bg-sky-50',
      Icon: Crown,
    },
  ];

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            {t.home.pillarsEyebrow}
          </p>
          <AnimatedHeadline
            text={language === 'zu' ? 'Esikwenzayo — Izinsika Eziyinhloko' : 'What We Do'}
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-3 max-w-3xl"
          />
          <p className="mt-4 text-lg text-slate-700 max-w-2xl leading-relaxed">
            {t.home.pillarsIntro}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.Icon;
            return (
              <RevealBlock key={pillar.num} delay={idx * 0.05}>
                <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 transition-all duration-200 hover:border-slate-300 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${pillar.iconColor} transition-transform duration-200 group-hover:scale-110`}>
                        <Icon className="h-5 w-5" weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold text-slate-500 tabular-nums">
                        {pillar.num}
                      </span>
                    </div>
                    <span className={`h-1.5 w-14 rounded-full ${pillar.barColor}`} aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">{pillar.title}</h2>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed">{pillar.desc}</p>
                </article>
              </RevealBlock>
            );
          })}
        </div>

        {/* Relevant AI-generated section visuals clearly marked as SAMPLE VISUAL */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <MediaFrame
            src="/src/assets/images/pillar_school_study_1796277922888.jpg"
            alt="High school textbooks, lined notebooks, and study pens on a sunlit community desk"
            demoLabel="SAMPLE VISUAL"
            caption="Staying in School — illustrative view representing homework support, discipline, and academic encouragement."
          />
          <MediaFrame
            src="/src/assets/images/pillar_skills_craft_1796277923455.jpg"
            alt="Youth skills workbench with career preparation laptop, measuring tape, and design notebooks"
            demoLabel="SAMPLE VISUAL"
            caption="Skills & Jobs — illustrative view representing practical workshops, job readiness, and future leadership."
          />
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Want to find out when our next community gathering takes place?
            </h2>
            <p className="text-base text-slate-700">
              Register your interest as a parent or guardian, or message Miss NY Shabalala directly on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/join"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-base font-semibold text-white hover:bg-slate-800 min-h-[48px]"
            >
              <span>{t.nav.joinUs}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" weight="bold" aria-hidden="true" />
            </Link>
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-900 hover:bg-slate-50 min-h-[48px]"
            >
              <span>{t.nav.getInvolved}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
