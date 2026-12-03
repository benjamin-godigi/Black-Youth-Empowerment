import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Crown,
  EnvelopeSimple,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  MapPin,
  Phone,
  ShieldCheck,
  UsersThree,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { HeroCommunityArtwork } from '../components/Illustrations';
import { AnimatedHeadline, RevealBlock } from '../components/MotionPrimitives';

export function HomePage() {
  const { t, language } = useLanguage();
  const tagline = language === 'zu' ? siteConfig.taglineZu : siteConfig.taglineEn;

  const pillars = [
    {
      num: '01',
      title: t.pillars.safeSpaces.title,
      desc: t.pillars.safeSpaces.shortDesc,
      barColor: 'bg-rose-600',
      iconColor: 'text-rose-600 bg-rose-50',
      Icon: ShieldCheck,
    },
    {
      num: '02',
      title: t.pillars.school.title,
      desc: t.pillars.school.shortDesc,
      barColor: 'bg-amber-500',
      iconColor: 'text-amber-600 bg-amber-50',
      Icon: GraduationCap,
    },
    {
      num: '03',
      title: t.pillars.skills.title,
      desc: t.pillars.skills.shortDesc,
      barColor: 'bg-emerald-600',
      iconColor: 'text-emerald-600 bg-emerald-50',
      Icon: Briefcase,
    },
    {
      num: '04',
      title: t.pillars.leadership.title,
      desc: t.pillars.leadership.shortDesc,
      barColor: 'bg-sky-600',
      iconColor: 'text-sky-600 bg-sky-50',
      Icon: Crown,
    },
  ];

  const involvement = [
    {
      title: t.involvementCards.parents.title,
      desc: t.involvementCards.parents.desc,
      cta: t.involvementCards.parents.cta,
      to: '/join',
      Icon: UsersThree,
      iconStyle: 'text-rose-600 bg-rose-50',
    },
    {
      title: t.involvementCards.volunteers.title,
      desc: t.involvementCards.volunteers.desc,
      cta: t.involvementCards.volunteers.cta,
      to: '/get-involved?tab=volunteers',
      Icon: HandHeart,
      iconStyle: 'text-amber-600 bg-amber-50',
    },
    {
      title: t.involvementCards.partners.title,
      desc: t.involvementCards.partners.desc,
      cta: t.involvementCards.partners.cta,
      to: '/get-involved?tab=partners',
      Icon: Handshake,
      iconStyle: 'text-emerald-600 bg-emerald-50',
    },
    {
      title: t.involvementCards.donors.title,
      desc: t.involvementCards.donors.desc,
      cta: t.involvementCards.donors.cta,
      to: '/donate',
      Icon: Heart,
      iconStyle: 'text-sky-600 bg-sky-50',
    },
  ];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-2.5 sm:space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-slate-600">
                {t.hero.kicker}
              </p>

              <AnimatedHeadline
                text={t.hero.headline}
                className="font-display text-[26px] sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]"
              />

              <p className="font-display text-base sm:text-xl font-bold rainbow-gradient-text leading-snug max-w-xl">
                “{tagline}”
              </p>

              <p className="text-[15px] sm:text-lg text-slate-700 leading-snug sm:leading-relaxed max-w-2xl">
                {t.hero.subheadline}
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-row sm:items-center gap-3 pt-0.5 sm:pt-1">
                <Link
                  to="/join"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-slate-800 transition-all duration-150 min-h-[46px] whitespace-nowrap shadow-sm"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                    weight="bold"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/donate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold text-slate-900 hover:bg-slate-50 hover:border-slate-400 transition-colors min-h-[46px] whitespace-nowrap"
                >
                  <span>{t.hero.secondaryCta}</span>
                </Link>
              </div>

              <p className="text-sm text-slate-600 pt-1">
                {t.hero.founderBadge}
                <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                <span>{t.hero.locationLabel}</span>
              </p>
            </div>

            <div className="lg:col-span-5 flex items-center">
              <div className="w-full">
                <HeroCommunityArtwork />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Founder Welcome */}
      <section className="border-y border-slate-200 bg-slate-50/80 watercolour-divider-top">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <RevealBlock className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              {t.home.welcomeEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              {t.home.welcomeTitle}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {t.home.welcomeBody}
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="group link-underline-animate inline-flex items-center gap-2 text-base font-semibold text-slate-900 hover:text-sky-700 min-h-[44px]"
              >
                <span>{t.home.readFounderLetter}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  weight="bold"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. Four Focus Pillars */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                {t.home.pillarsEyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t.home.pillarsTitle}
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {t.home.pillarsIntro}
              </p>
            </div>
            <Link
              to="/what-we-do"
              className="group link-underline-animate inline-flex items-center gap-2 text-base font-semibold text-slate-900 hover:text-sky-700 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{t.home.viewAllWork}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                weight="bold"
                aria-hidden="true"
              />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.Icon;
              return (
                <RevealBlock key={pillar.num} delay={idx * 0.06}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-slate-300 hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${pillar.iconColor} transition-transform duration-200 group-hover:scale-110`}>
                            <Icon className="h-5 w-5" weight="duotone" aria-hidden="true" />
                          </span>
                          <span className="font-display text-sm font-bold text-slate-500 tabular-nums">
                            {pillar.num}
                          </span>
                        </div>
                        <span className={`h-1.5 w-12 rounded-full ${pillar.barColor}`} aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-base text-slate-700 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. A Message to Parents Trust Block */}
      <section className="border-y border-slate-200 bg-slate-50 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
          <RevealBlock className="rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-sm p-6 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  <ShieldCheck className="h-5 w-5 shrink-0" weight="duotone" aria-hidden="true" />
                  <span>{t.home.parentsEyebrow}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                  {t.home.parentsTitle}
                </h2>
                <p className="font-display text-lg sm:text-xl font-semibold text-slate-800">
                  {t.home.parentsQuote}
                </p>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  {t.home.parentsBody}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  to="/join"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 transition-colors min-h-[48px] text-center shadow-sm"
                >
                  <span>{t.home.registerYoungPerson}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                    weight="bold"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/child-safeguarding"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors min-h-[48px] text-center"
                >
                  <span>{t.footer.childSafeguarding}</span>
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 5. How to Get Involved */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
          <RevealBlock className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              {t.home.involvedEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.home.involvedTitle}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {t.home.involvedIntro}
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {involvement.map((card, idx) => {
              const Icon = card.Icon;
              return (
                <RevealBlock key={card.title} delay={idx * 0.05}>
                  <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:border-slate-300 hover:shadow-md">
                    <div className="space-y-3">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.iconStyle} transition-transform duration-200 group-hover:scale-110`}>
                        <Icon className="h-5 w-5" weight="duotone" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-slate-900">{card.title}</h3>
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{card.desc}</p>
                    </div>
                    <Link
                      to={card.to}
                      className="link-underline-animate inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-sky-700 min-h-[40px] w-fit"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                        weight="bold"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Direct Contact Strip */}
      <section className="border-t border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {t.home.contactStripTitle}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                {t.home.contactStripSubtitle}
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-wrap gap-3">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-all duration-150 min-h-[48px]"
              >
                <WhatsappLogo
                  className="h-5 w-5 shrink-0 transition-transform duration-150 group-hover:scale-110"
                  weight="fill"
                  aria-hidden="true"
                />
                <span>{t.common.whatsappChat}</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors min-h-[48px]"
              >
                <Phone className="h-4 w-4 shrink-0" weight="duotone" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors min-h-[48px]"
              >
                <EnvelopeSimple className="h-4 w-4 shrink-0" weight="duotone" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a
                href={siteConfig.contact.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors min-h-[48px]"
              >
                <MapPin className="h-4 w-4 shrink-0" weight="duotone" aria-hidden="true" />
                <span>{siteConfig.contact.locationShort}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
