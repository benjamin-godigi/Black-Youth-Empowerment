import React from 'react';
import { siteConfig } from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Draft Policy · Prepared for NPO Review
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Privacy Policy (POPIA-Aligned Draft)
          </h1>
          <p className="mt-3 text-base text-slate-700 leading-relaxed">
            This draft explains how Black Youth Empowerment handles personal information in line with South Africa’s Protection of Personal Information Act (POPIA). It awaits final approval by the NPO’s leadership.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-12 space-y-8 text-base text-slate-800 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">1. Who We Are</h2>
          <p>
            Black Youth Empowerment is a community non-profit in {siteConfig.contact.locationFull}, founded and chaired by {siteConfig.founder.name}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">2. Information We Collect</h2>
          <p>
            When you submit a contact, join, volunteer, or partner form, we collect only the details you choose to provide: name, contact phone or email, area/section, and your message. When registering interest for a young person under 18, we collect information from the parent or legal guardian, plus only the young person’s first name and age group.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">3. Protection of Children’s Information (POPIA Section 35)</h2>
          <p>
            We never intentionally collect personal data directly from a minor without the clear consent of a parent or legal guardian. No child’s photo, video, or full name is ever shared publicly without written guardian consent.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">4. Why We Use Your Information</h2>
          <p>
            Information is used strictly to reply to inquiries, coordinate youth mentorship with parents and guardians, screen volunteers, or work with community partners. We never sell, rent, or trade personal details.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">5. Cookies &amp; Analytics</h2>
          <p>
            This website does not use intrusive advertising trackers or third-party cookie banners. Your English/isiZulu language preference is stored locally in your browser only.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900">6. Access, Corrections &amp; Deletion</h2>
          <p>
            Parents, guardians, volunteers, and visitors may ask to view, correct, or delete their personal details at any time by contacting {siteConfig.founder.name} on{' '}
            <a href={siteConfig.contact.phoneHref} className="underline font-semibold">
              {siteConfig.contact.phoneDisplay}
            </a>{' '}
            or{' '}
            <a href={siteConfig.contact.emailHref} className="underline font-semibold">
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
