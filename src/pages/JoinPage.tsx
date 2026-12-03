import React, { useState } from 'react';
import { ShieldCheck } from '@phosphor-icons/react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { useFormSubmit } from '../hooks/useFormSubmit';
import { validateJoinForm } from '../utils/validation';
import { FieldError, FormAlert } from '../components/FormFeedback';
import { TurnstileWidget } from '../components/TurnstileWidget';
import { AnimatedHeadline } from '../components/MotionPrimitives';
import { ParentFaqAccordion } from '../components/ParentFaqAccordion';

export function JoinPage() {
  const { language } = useLanguage();
  const { state, submit } = useFormSubmit();

  const [guardianName, setGuardianName] = useState('');
  const [relationship, setRelationship] = useState('Mother');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [youthFirstName, setYouthFirstName] = useState('');
  const [youthAgeGroup, setYouthAgeGroup] = useState('13-15');
  const [area, setArea] = useState('Umlazi U Section');
  const [focusInterest, setFocusInterest] = useState('Safe Spaces & Mentorship');
  const [notes, setNotes] = useState('');
  const [parentConsent, setParentConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await submit(
      {
        type: 'join',
        guardianName,
        relationship,
        phone,
        email,
        youthFirstName,
        youthAgeGroup,
        area,
        focusInterest,
        notes,
        parentConsent,
        website,
        turnstileToken,
      },
      () =>
        validateJoinForm({
          guardianName,
          relationship,
          phone,
          email,
          youthFirstName,
          youthAgeGroup,
          area,
          focusInterest,
          parentConsent,
        })
    );
    if (ok) {
      setGuardianName('');
      setPhone('');
      setEmail('');
      setYouthFirstName('');
      setNotes('');
      setParentConsent(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Parents &amp; Guardians
          </p>
          <AnimatedHeadline
            text={language === 'zu' ? 'Bhalisa Umuntu Omusha' : 'Join Black Youth Empowerment'}
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-3 max-w-3xl"
          />
          <p className="mt-4 text-lg text-slate-700 max-w-2xl leading-relaxed">
            Parents or legal guardians can register interest here for a young person in Umlazi or nearby Durban communities. Miss NY Shabalala will get in touch directly to welcome your family.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <FormAlert status={state.status} message={state.message} />

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="join-website">Leave blank</label>
              <input
                id="join-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="join-guardian" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Parent or Guardian Full Name *
                </label>
                <input
                  id="join-guardian"
                  type="text"
                  required
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
                />
                <FieldError error={state.fieldErrors.guardianName} />
              </div>
              <div>
                <label htmlFor="join-rel" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Relationship to Young Person *
                </label>
                <select
                  id="join-rel"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 min-h-[48px]"
                >
                  <option value="Mother">Mother</option>
                  <option value="Father">Father</option>
                  <option value="Grandparent">Grandparent</option>
                  <option value="Aunt / Uncle">Aunt / Uncle</option>
                  <option value="Older Sibling">Older Sibling</option>
                  <option value="Legal Guardian">Legal Guardian</option>
                </select>
                <FieldError error={state.fieldErrors.relationship} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="join-phone" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Parent / Guardian Phone or WhatsApp *
                </label>
                <input
                  id="join-phone"
                  type="tel"
                  required
                  placeholder="064 011 2941"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
                />
                <FieldError error={state.fieldErrors.phone} />
              </div>
              <div>
                <label htmlFor="join-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  id="join-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
                />
                <FieldError error={state.fieldErrors.email} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label htmlFor="join-youth-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Young Person’s First Name *
                </label>
                <input
                  id="join-youth-name"
                  type="text"
                  required
                  value={youthFirstName}
                  onChange={(e) => setYouthFirstName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
                />
                <FieldError error={state.fieldErrors.youthFirstName} />
              </div>
              <div>
                <label htmlFor="join-age" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Age Group *
                </label>
                <select
                  id="join-age"
                  value={youthAgeGroup}
                  onChange={(e) => setYouthAgeGroup(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 min-h-[48px]"
                >
                  <option value="Under 10">Under 10 years</option>
                  <option value="10-12">10 – 12 years</option>
                  <option value="13-15">13 – 15 years</option>
                  <option value="16-18">16 – 18 years</option>
                  <option value="19-24">19 – 24 years</option>
                </select>
                <FieldError error={state.fieldErrors.youthAgeGroup} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="join-area" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Section / Area *
                </label>
                <input
                  id="join-area"
                  type="text"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
                />
                <FieldError error={state.fieldErrors.area} />
              </div>
              <div>
                <label htmlFor="join-focus" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  What support are you looking for?
                </label>
                <select
                  id="join-focus"
                  value={focusInterest}
                  onChange={(e) => setFocusInterest(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 min-h-[48px]"
                >
                  <option value="Safe Spaces & Mentorship">Safe Spaces &amp; Mentorship</option>
                  <option value="Staying in School">Staying in School</option>
                  <option value="Skills & Jobs">Skills &amp; Jobs</option>
                  <option value="Leadership">Leadership</option>
                  <option value="All of the above">All of the above</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="join-notes" className="block text-sm font-semibold text-slate-900 mb-1.5">
                Anything you would like Miss NY Shabalala to know (Optional)
              </label>
              <textarea
                id="join-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900"
              />
            </div>

            {/* Mandatory POPIA Parental Consent */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  id="join-consent"
                  type="checkbox"
                  checked={parentConsent}
                  onChange={(e) => setParentConsent(e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-slate-300 text-slate-900 shrink-0"
                />
                <span className="text-sm text-slate-800 leading-relaxed">
                  <strong>Parental / Guardian Consent (POPIA):</strong> I confirm that I am the parent or legal guardian of the young person named above, and I give consent for Black Youth Empowerment to receive these contact details solely to contact me about youth mentorship and support in line with our{' '}
                  <Link to="/privacy-policy" className="underline font-semibold text-slate-900">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link to="/child-safeguarding" className="underline font-semibold text-slate-900">
                    Child Safeguarding Policy
                  </Link>
                  . *
                </span>
              </label>
              <FieldError error={state.fieldErrors.parentConsent} />
            </div>

            <TurnstileWidget onToken={setTurnstileToken} />

            <button
              type="submit"
              disabled={state.status === 'submitting'}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-slate-900 px-7 py-3.5 text-base font-semibold text-white hover:bg-slate-800 disabled:opacity-60 min-h-[48px]"
            >
              {state.status === 'submitting' ? 'Sending Registration...' : 'Submit Registration Interest'}
            </button>
          </form>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <ShieldCheck className="h-5 w-5" weight="duotone" aria-hidden="true" />
                <span>Your Family’s Privacy Matters</span>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                We only collect the young person’s first name, age bracket, and a parent or guardian’s contact details. We never share family information with outside parties, and we never publish any child’s photo or name without written consent.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">Quick Answers</h2>
              <ParentFaqAccordion />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
