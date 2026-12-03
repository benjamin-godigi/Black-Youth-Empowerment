import React from 'react';
import { ArrowRight, Handshake, ShieldCheck } from '@phosphor-icons/react';
import { Link } from '../context/RouterContext';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedHeadline, RevealBlock } from '../components/MotionPrimitives';
import { ParentFaqAccordion } from '../components/ParentFaqAccordion';

export function AboutPage() {
  const { language } = useLanguage();

  const values = [
    {
      name: 'Love',
      desc: 'We guide young people with warmth, patience, and genuine care—never harsh punishment.',
    },
    {
      name: 'Discipline',
      desc: 'We encourage steady daily habits, responsibility, and staying committed to school and growth.',
    },
    {
      name: 'Respect',
      desc: 'We teach respect for parents, elders, peers, and oneself in every space we share.',
    },
    {
      name: 'Confidence',
      desc: 'We help young people see their own worth and potential so they can stand tall.',
    },
    {
      name: 'Protection',
      desc: 'We actively guard youth against drugs, crime, and harmful influences in our community.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            {siteConfig.contact.locationShort}
          </p>
          <AnimatedHeadline
            text={language === 'zu' ? 'Ngathi — Umyalezo kaMiss NY Shabalala' : 'About Black Youth Empowerment'}
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-3 max-w-3xl"
          />
          <p className="mt-4 text-lg text-slate-700 max-w-2xl leading-relaxed">
            Founded in Umlazi (U Section), Durban by {siteConfig.founder.name} to give young people a safe, loving community where they can rise stronger and wiser together.
          </p>
        </div>
      </section>

      {/* Founder's Message + Original Flyer */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <article className="lg:col-span-7 space-y-5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Founder &amp; Chairman’s Message
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Good day, my community.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-slate-800 leading-relaxed">
              <p>
                My name is <strong>Miss NY Shabalala</strong>, Founder and Chairman of Black Youth Empowerment. I stand before you today not as a stranger, but as your sister, your daughter, and a mother of this community.
              </p>
              <p>
                I started this group because I love our youth and I see their pain, their talent, and their potential. Our intention is pure and good. We want to give our children a better future. We want to keep them safe from drugs, crime, and bad influences.
              </p>
              <p>
                We want to teach them discipline, respect, confidence, and skills to build their own future. We want to help them stay in school, find jobs, and become leaders.
              </p>
              <p>
                Parents, I am asking you to trust us with your children. We will protect them like our own. We will guide them with love, not punishment. We will listen to them and walk with them.
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold rainbow-gradient-text pt-2">
                “{siteConfig.taglineEn}”
              </p>
              <p className="font-semibold text-slate-900">
                Thank you for trusting me. Let’s build our youth together.
              </p>
            </div>

            {siteConfig.registration.npoNumber && (
              <div className="pt-4 border-t border-slate-200 text-sm text-slate-700">
                <p>
                  Registered Non-Profit Organisation Number:{' '}
                  <strong className="text-slate-900">{siteConfig.registration.npoNumber}</strong>
                </p>
              </div>
            )}
          </article>

          <aside className="lg:col-span-5">
            <figure className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
              <img
                src={siteConfig.assets.flyerPath}
                alt="Original Black Youth Empowerment community flyer with Miss NY Shabalala's message to the Umlazi community"
                className="w-full h-auto rounded-xl border border-slate-200"
              />
              <figcaption className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Original community flyer shared in Umlazi, U Section, Durban.
              </figcaption>
            </figure>
          </aside>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <RevealBlock className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Our Guiding Values
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              What shapes every conversation and activity
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, idx) => (
              <RevealBlock key={v.name} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md">
                  <h3 className="font-display text-xl font-bold text-slate-900">{v.name}</h3>
                  <p className="mt-2 text-base text-slate-700 leading-relaxed">{v.desc}</p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise to Parents + Interactive FAQ Accordion */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <RevealBlock className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6 shadow-sm">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <ShieldCheck className="h-5 w-5" weight="duotone" aria-hidden="true" />
            <span>Our Promise to Parents &amp; Guardians</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 max-w-2xl">
            Open doors, honest communication, and loving protection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-slate-700 leading-relaxed">
            <p>
              <strong className="block text-slate-900 mb-1">Listening first</strong>
              We take time to hear young people’s challenges without judgement, walking beside them with patience.
            </p>
            <p>
              <strong className="block text-slate-900 mb-1">Love, not punishment</strong>
              Discipline grows from respect, encouragement, and positive example—never fear or harshness.
            </p>
            <p>
              <strong className="block text-slate-900 mb-1">Parent partnership</strong>
              Parents and guardians are always respected as the primary voices in their children’s lives, and no child’s photo or name is shared without consent.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/join"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 min-h-[48px]"
            >
              <span>Register a Young Person</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" weight="bold" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-900 hover:bg-slate-50 min-h-[48px]"
            >
              <Handshake className="h-5 w-5" weight="duotone" aria-hidden="true" />
              <span>Speak With Miss Shabalala</span>
            </Link>
          </div>
        </RevealBlock>

        <RevealBlock className="space-y-5 max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Questions Parents Often Ask
          </h2>
          <ParentFaqAccordion />
        </RevealBlock>
      </section>
    </div>
  );
}
