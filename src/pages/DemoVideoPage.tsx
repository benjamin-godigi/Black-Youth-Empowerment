import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  DownloadSimple,
  EnvelopeSimple,
  Images,
  Palette,
  Phone,
  PlayCircle,
  Sparkle,
  Translate,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link } from '../context/RouterContext';
import { AnimatedHeadline, RevealBlock } from '../components/MotionPrimitives';

interface VideoChapter {
  id: string;
  time: number;
  label: string;
  title: string;
  summary: string;
}

const CHAPTERS: VideoChapter[] = [
  {
    id: 'intro',
    time: 0,
    label: '0:00',
    title: 'Mobile-First Overview',
    summary: 'Desktop and smartphone walkthrough designed for fast loading on mobile data.',
  },
  {
    id: 'flyer',
    time: 5.1,
    label: '0:05',
    title: 'Flyer & Founder Voice',
    summary: 'Preserves Miss NY Shabalala’s exact letter and circular rainbow badge.',
  },
  {
    id: 'zulu',
    time: 10.2,
    label: '0:10',
    title: 'English & isiZulu',
    summary: 'One-tap language switch so every parent and elder in Umlazi feels at home.',
  },
  {
    id: 'programs',
    time: 15.2,
    label: '0:15',
    title: 'Programs & Join Us',
    summary: 'Four youth pillars, parent FAQ accordion, and POPIA-aware registration.',
  },
  {
    id: 'community',
    time: 20.3,
    label: '0:20',
    title: 'Partners & WhatsApp',
    summary: 'Volunteer tabs, sponsor support, and direct 1-tap WhatsApp messaging.',
  },
  {
    id: 'customize',
    time: 25.3,
    label: '0:25',
    title: 'Easy Customization',
    summary: 'Swap sample visuals with real community photos and official NPO details.',
  },
  {
    id: 'contact',
    time: 30.4,
    label: '0:30',
    title: 'Launch Under R1,000',
    summary: 'Direct designer contact card to finalize and launch your official website.',
  },
];

interface CustomizationTab {
  id: 'photos' | 'details' | 'features';
  label: string;
  headline: string;
  description: string;
  beforeText: string;
  afterText: string;
}

const CUSTOMIZATION_TABS: CustomizationTab[] = [
  {
    id: 'photos',
    label: 'Real Photos',
    headline: 'Replace every sample visual with your real community moments',
    description:
      'Every visual currently marked "SAMPLE VISUAL" is a clean placeholder slot ready for approved photos from Umlazi sessions, mentors, and events.',
    beforeText: 'Demo state: Editorial sample illustrations & clearly labeled placeholder slots.',
    afterText: 'Official site: Real photos of your workshops, mentors, and community flyer.',
  },
  {
    id: 'details',
    label: 'NPO & Banking',
    headline: 'Unlock verified registration numbers, meeting times & EFT banking',
    description:
      'Nothing was guessed or invented. As soon as you share your NPO number, street address, or bank details, they turn on cleanly across the site.',
    beforeText: 'Demo state: Unverified NPO/banking fields stay safely hidden from visitors.',
    afterText: 'Official site: Verified NPO badge, EFT donation block, and PayFast button active.',
  },
  {
    id: 'features',
    label: 'More Content',
    headline: 'Add extra pages, news stories, or social links whenever you need',
    description:
      'Want an events calendar, more isiZulu refinements, or links to Facebook and Instagram? We continue building on top of this exact foundation.',
    beforeText: 'Demo state: Core 10-page structure ready to test on any phone or laptop.',
    afterText: 'Official site: Ongoing news updates, photo gallery items, and social links live.',
  },
];

const BEN_WHATSAPP_HREF =
  'https://wa.me/27664846986?text=Hi%20Ben%2C%20I%20watched%20the%20Black%20Youth%20Empowerment%20demo%20video%20and%20would%20like%20to%20discuss%20finalizing%20the%20website.';

export function DemoVideoPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTabId, setActiveTabId] = useState<CustomizationTab['id']>('photos');

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const onTimeUpdate = () => setCurrentTime(el.currentTime);
    el.addEventListener('timeupdate', onTimeUpdate);
    return () => el.removeEventListener('timeupdate', onTimeUpdate);
  }, []);

  const jumpToChapter = (seconds: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = seconds;
    void el.play().catch(() => {});
  };

  const activeChapter = [...CHAPTERS].reverse().find((c) => currentTime >= c.time - 0.1) ?? CHAPTERS[0];
  const activeCustomTab = CUSTOMIZATION_TABS.find((t) => t.id === activeTabId) ?? CUSTOMIZATION_TABS[0];

  return (
    <div className="bg-white">
      {/* Dark Studio Video Showcase Header */}
      <section className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-800">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 12% 18%, rgba(239,68,68,0.28), transparent 42%), radial-gradient(circle at 52% 10%, rgba(245,158,11,0.25), transparent 44%), radial-gradient(circle at 86% 24%, rgba(16,185,129,0.26), transparent 42%), radial-gradient(circle at 75% 84%, rgba(14,165,233,0.28), transparent 42%)',
          }}
        />
        <div className="h-1.5 w-full rainbow-gradient-bar relative z-10" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <PlayCircle className="h-4 w-4" weight="fill" aria-hidden="true" />
              <span>Interactive Product Walkthrough · Custom Demo</span>
            </span>

            <AnimatedHeadline
              text="See How Your Website Works in Action."
              className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-4 leading-tight"
            />

            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Press play below for a 37-second captioned tour set to an upbeat instrumental groove—showing how parents, volunteers, and sponsors experience Black Youth Empowerment online.
            </p>
          </div>

          {/* Theater Player + Chapter Strip */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl">
                <div className="bg-slate-900/95 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-medium text-slate-400 truncate">
                    black-youth-empowerment-demo.mp4 · 1280×720 HD
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 shrink-0">
                    Captioned
                  </span>
                </div>

                <video
                  ref={videoRef}
                  controls
                  playsInline
                  preload="metadata"
                  poster="/assets/demo-poster.jpg"
                  className="w-full aspect-video bg-slate-950 block"
                >
                  <source src="/assets/demo-walkthrough.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video. You can{' '}
                  <a href="/assets/demo-walkthrough.mp4" className="underline text-amber-300">
                    download the walkthrough MP4
                  </a>
                  .
                </video>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-400">
                  Tip: Click any chapter on the right to jump straight to that feature, or unmute for the beat.
                </p>
                <a
                  href="/assets/demo-walkthrough.mp4"
                  download="Black-Youth-Empowerment-Website-Demo.mp4"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors min-h-[44px]"
                >
                  <DownloadSimple className="h-4 w-4 text-amber-300" weight="bold" aria-hidden="true" />
                  <span>Download Video (MP4)</span>
                </a>
              </div>
            </div>

            {/* Interactive Chapters Panel */}
            <aside className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Jump to Scene
                </h2>
                <span className="text-xs font-semibold text-sky-400">7 Chapters</span>
              </div>

              <div className="mt-3 space-y-2">
                {CHAPTERS.map((chapter) => {
                  const isActive = activeChapter.id === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => jumpToChapter(chapter.time)}
                      className={`w-full text-left rounded-xl px-3.5 py-2.5 transition-colors border ${
                        isActive
                          ? 'bg-slate-800 border-amber-400/60 text-white'
                          : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-800/70 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{chapter.title}</span>
                        <span
                          className={`text-xs font-mono px-2 py-0.5 rounded-md ${
                            isActive ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {chapter.label}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400 leading-snug">{chapter.summary}</p>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Interactive Customization Explorer */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <RevealBlock className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
            How This Demo Works
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            What we can update together before going live
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-700 leading-relaxed">
            Everything you saw in the video is already built and working right here. Explore how easy it is to tailor each part to your community:
          </p>
        </RevealBlock>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Customization options">
            {CUSTOMIZATION_TABS.map((tab) => {
              const selected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all min-h-[44px] ${
                    selected
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {tab.id === 'photos' && <Images className="h-4 w-4" weight="duotone" aria-hidden="true" />}
                  {tab.id === 'details' && <CheckCircle className="h-4 w-4" weight="duotone" aria-hidden="true" />}
                  {tab.id === 'features' && <Palette className="h-4 w-4" weight="duotone" aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {activeCustomTab.headline}
              </h3>
              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                {activeCustomTab.description}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <span className="inline-block rounded-md bg-amber-100 text-amber-900 px-2.5 py-1 text-xs font-bold uppercase tracking-wider">
                  Current Demo
                </span>
                <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {activeCustomTab.beforeText}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                <span className="inline-block rounded-md bg-emerald-700 text-white px-2.5 py-1 text-xs font-bold uppercase tracking-wider">
                  Final Official Site
                </span>
                <p className="mt-3 text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                  {activeCustomTab.afterText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Try the Live Pages Directly */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/"
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-slate-300 hover:shadow-md transition-all"
          >
            <Sparkle className="h-6 w-6 text-amber-600" weight="duotone" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">Explore Home</h3>
            <p className="mt-1 text-sm text-slate-600">Hero, rainbow accent &amp; pillars.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-700">
              Open <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" weight="bold" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/about"
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-slate-300 hover:shadow-md transition-all"
          >
            <Translate className="h-6 w-6 text-emerald-700" weight="duotone" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">Founder &amp; Flyer</h3>
            <p className="mt-1 text-sm text-slate-600">Full letter &amp; parent FAQ.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-700">
              Open <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" weight="bold" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/join"
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-slate-300 hover:shadow-md transition-all"
          >
            <CheckCircle className="h-6 w-6 text-sky-700" weight="duotone" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">Join Us Form</h3>
            <p className="mt-1 text-sm text-slate-600">Parent consent registration.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-700">
              Open <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" weight="bold" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/get-involved"
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-slate-300 hover:shadow-md transition-all"
          >
            <WhatsappLogo className="h-6 w-6 text-violet-700" weight="duotone" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">Get Involved</h3>
            <p className="mt-1 text-sm text-slate-600">Volunteers &amp; partner forms.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-700">
              Open <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" weight="bold" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* Ben Contact & Under R1,000 Launch Offer */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="rounded-3xl bg-slate-950 text-white p-7 sm:p-10 shadow-xl overflow-hidden relative">
            <div className="h-1.5 w-full rainbow-gradient-bar absolute top-0 left-0 right-0" aria-hidden="true" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Website Build Offer · Under R1,000
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-2 leading-tight">
                  Ready to customize and launch your official website?
                </h2>
                <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                  I’m <strong className="text-white">Ben</strong>, a freelance web designer focused on affordable, high-end builds. If you like this demo, message me directly—we’ll swap in your real photos, update any content, and get everything ready for under R1,000.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={BEN_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3.5 text-base font-bold text-white transition-colors min-h-[48px]"
                >
                  <WhatsappLogo className="h-5 w-5" weight="fill" aria-hidden="true" />
                  <span>WhatsApp Ben · 066 484 6986</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="tel:+27664846986"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition-colors min-h-[48px]"
                  >
                    <Phone className="h-4 w-4 text-amber-300" weight="bold" aria-hidden="true" />
                    <span>066 484 6986</span>
                  </a>
                  <a
                    href="mailto:ben4designwork@gmail.com"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition-colors min-h-[48px]"
                  >
                    <EnvelopeSimple className="h-4 w-4 text-sky-300" weight="bold" aria-hidden="true" />
                    <span className="truncate">ben4designwork@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
