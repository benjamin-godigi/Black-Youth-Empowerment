import React from 'react';
import { siteConfig } from '../config/siteConfig';

export function ChildSafeguardingPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Draft Policy · Prepared for NPO Review
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Child Safeguarding Policy (Draft)
          </h1>
          <p className="mt-3 text-base text-slate-700 leading-relaxed">
            This draft reflects our founder’s promise to protect young people like our own, aligned with the South African Children’s Act. It awaits final review and adoption by the NPO’s leadership.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-12 space-y-8 text-base text-slate-800 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">1. Our Core Commitment</h2>
          <p>
            Every child and young person has the right to safety, dignity, respect, and encouragement. Black Youth Empowerment protects young people from abuse, neglect, exploitation, drugs, crime, and harmful influences.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">2. Guiding With Love, Not Punishment</h2>
          <p>
            No physical punishment, humiliation, verbal abuse, or intimidation is ever allowed in any Black Youth Empowerment space. Mentors listen patiently and guide young people with warmth and clear boundaries.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">3. Parent &amp; Guardian Partnership</h2>
          <p>
            Parents and legal guardians remain central partners. Participation of minors requires parent or guardian consent, and families are welcome to ask questions or attend sessions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">4. Photos, Stories &amp; Privacy</h2>
          <p>
            No child’s photograph, video, or full name may be published online or in printed flyers without explicit written permission from their parent or legal guardian.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">5. Volunteer Screening &amp; Accountability</h2>
          <p>
            All volunteers and community mentors must agree to this policy and undergo community screening and supervision before working directly with young people.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">6. Reporting a Concern</h2>
          <p>
            Any child, parent, or community member who has a safety concern should contact {siteConfig.founder.name} immediately by calling{' '}
            <a href={siteConfig.contact.phoneHref} className="underline font-semibold">
              {siteConfig.contact.phoneDisplay}
            </a>{' '}
            or emailing{' '}
            <a href={siteConfig.contact.emailHref} className="underline font-semibold">
              {siteConfig.contact.email}
            </a>
            . Urgent danger should also be reported immediately to SAPS (10111) or Childline South Africa (116).
          </p>
        </section>
      </article>
    </div>
  );
}
