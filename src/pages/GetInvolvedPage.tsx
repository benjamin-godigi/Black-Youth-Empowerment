import React, { useEffect, useState } from 'react';
import { ArrowRight, HandHeart, Handshake, Heart, UsersThree } from '@phosphor-icons/react';
import { Link, useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { useFormSubmit } from '../hooks/useFormSubmit';
import { validatePartnerForm, validateVolunteerForm } from '../utils/validation';
import { FieldError, FormAlert } from '../components/FormFeedback';
import { TurnstileWidget } from '../components/TurnstileWidget';
import { AnimatedHeadline } from '../components/MotionPrimitives';

type TabKey = 'parents' | 'volunteers' | 'partners' | 'donors';

function getTabFromSearch(search: string): TabKey {
  const params = new URLSearchParams(search);
  const raw = params.get('tab');
  if (raw === 'volunteers' || raw === 'partners' || raw === 'donors' || raw === 'parents') {
    return raw;
  }
  return 'parents';
}

export function GetInvolvedPage() {
  const { t, language } = useLanguage();
  const { search } = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>(() => getTabFromSearch(search));

  useEffect(() => {
    setActiveTab(getTabFromSearch(search));
  }, [search]);

  const tabs: { key: TabKey; label: string; Icon: React.ElementType }[] = [
    { key: 'parents', label: t.involvementCards.parents.title, Icon: UsersThree },
    { key: 'volunteers', label: t.involvementCards.volunteers.title, Icon: HandHeart },
    { key: 'partners', label: t.involvementCards.partners.title, Icon: Handshake },
    { key: 'donors', label: t.involvementCards.donors.title, Icon: Heart },
  ];

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            {t.home.involvedEyebrow}
          </p>
          <AnimatedHeadline
            text={language === 'zu' ? 'Zibandakanye Nathi' : 'Get Involved'}
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-3 max-w-3xl"
          />
          <p className="mt-4 text-lg text-slate-700 max-w-2xl leading-relaxed">
            {t.home.involvedIntro}
          </p>

          {/* Accessible Segmented Tab Controls with Phosphor Icons */}
          <div
            role="tablist"
            aria-label="Ways to get involved"
            className="mt-8 inline-flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5 border border-slate-200"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.key;
              const Icon = tab.Icon;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`tab-${tab.key}`}
                  aria-controls={`panel-${tab.key}`}
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-150 whitespace-nowrap min-h-[44px] ${
                    selected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" weight={selected ? 'fill' : 'duotone'} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        {activeTab === 'parents' && (
          <div id="panel-parents" role="tabpanel" aria-labelledby="tab-parents" className="max-w-2xl space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              For Parents, Guardians &amp; Young People
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              We walk alongside families in Umlazi U Section and neighbouring areas to keep young people safe from drugs, crime, and negative influences while building discipline, respect, and practical skills.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Parents and guardians are asked to register their young person’s interest first so we can speak directly, answer every question, and confirm consent.
            </p>
            <div className="pt-2">
              <Link
                to="/join"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 min-h-[48px]"
              >
                <span>Open Parent &amp; Youth Registration Form</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'volunteers' && (
          <div id="panel-volunteers" role="tabpanel" aria-labelledby="tab-volunteers" className="max-w-2xl space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Volunteer Your Time or Skills
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Caring community members—teachers, mentors, coaches, tradespeople, and elders—help young people stay encouraged. All volunteers must agree to our child safeguarding screening.
              </p>
            </div>
            <VolunteerForm />
          </div>
        )}

        {activeTab === 'partners' && (
          <div id="panel-partners" role="tabpanel" aria-labelledby="tab-partners" className="max-w-2xl space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Schools, Churches, Businesses, Government &amp; Fellow NPOs
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Building our youth takes all of us working side by side. Reach out if your school, congregation, business, or organisation wants to collaborate on workshops, job readiness, safe spaces, or learner support.
              </p>
            </div>
            <PartnerForm />
          </div>
        )}

        {activeTab === 'donors' && (
          <div id="panel-donors" role="tabpanel" aria-labelledby="tab-donors" className="max-w-2xl space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Support Black Youth Empowerment
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Every contribution—financial or in-kind (stationery, learning materials, refreshments, skills equipment)—helps keep guidance and safe spaces welcoming for Umlazi youth.
            </p>
            <div className="pt-2">
              <Link
                to="/donate"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 min-h-[48px]"
              >
                <span>Go to Support &amp; Donate Page</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function VolunteerForm() {
  const { state, submit } = useFormSubmit();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState('Umlazi U Section');
  const [skillsOrRole, setSkillsOrRole] = useState('');
  const [availability, setAvailability] = useState('Weekends');
  const [message, setMessage] = useState('');
  const [safeguardingAgree, setSafeguardingAgree] = useState(false);
  const [website, setWebsite] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await submit(
      {
        type: 'volunteer',
        name,
        phone,
        email,
        area,
        skillsOrRole,
        availability,
        message,
        safeguardingAgree,
        website,
        turnstileToken,
      },
      () =>
        validateVolunteerForm({
          name,
          phone,
          email,
          area,
          skillsOrRole,
          availability,
          safeguardingAgree,
        })
    );
    if (ok) {
      setName('');
      setPhone('');
      setEmail('');
      setSkillsOrRole('');
      setMessage('');
      setSafeguardingAgree(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <FormAlert status={state.status} message={state.message} />

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="vol-website">Leave blank</label>
        <input
          id="vol-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="vol-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
          Full Name *
        </label>
        <input
          id="vol-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
        />
        <FieldError error={state.fieldErrors.name} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="vol-phone" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="vol-phone"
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
          <label htmlFor="vol-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Email Address (Optional)
          </label>
          <input
            id="vol-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
          />
          <FieldError error={state.fieldErrors.email} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="vol-area" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Area / Section
          </label>
          <input
            id="vol-area"
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
          />
        </div>
        <div>
          <label htmlFor="vol-avail" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Availability
          </label>
          <select
            id="vol-avail"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 min-h-[48px]"
          >
            <option value="Weekdays (After School)">Weekdays (After School)</option>
            <option value="Weekends">Weekends</option>
            <option value="School Holidays">School Holidays</option>
            <option value="Flexible / Occasional">Flexible / Occasional</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="vol-skills" className="block text-sm font-semibold text-slate-900 mb-1.5">
          How would you like to help? *
        </label>
        <input
          id="vol-skills"
          type="text"
          required
          placeholder="e.g. School homework support, mentorship, sports, job readiness"
          value={skillsOrRole}
          onChange={(e) => setSkillsOrRole(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
        />
        <FieldError error={state.fieldErrors.skillsOrRole} />
      </div>

      <div>
        <label htmlFor="vol-msg" className="block text-sm font-semibold text-slate-900 mb-1.5">
          Short Note (Optional)
        </label>
        <textarea
          id="vol-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900"
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={safeguardingAgree}
            onChange={(e) => setSafeguardingAgree(e.target.checked)}
            className="mt-1 h-5 w-5 rounded border-slate-300 text-slate-900 shrink-0"
          />
          <span className="text-sm text-slate-700 leading-relaxed">
            I agree to follow Black Youth Empowerment’s{' '}
            <Link to="/child-safeguarding" className="underline font-semibold text-slate-900">
              Child Safeguarding Policy
            </Link>{' '}
            and participate in community screening before working with youth. *
          </span>
        </label>
        <FieldError error={state.fieldErrors.safeguardingAgree} />
      </div>

      <TurnstileWidget onToken={setTurnstileToken} />

      <button
        type="submit"
        disabled={state.status === 'submitting'}
        className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 disabled:opacity-60 min-h-[48px]"
      >
        {state.status === 'submitting' ? 'Sending...' : 'Send Volunteer Offer'}
      </button>
    </form>
  );
}

function PartnerForm() {
  const { state, submit } = useFormSubmit();
  const [organizationName, setOrganizationName] = useState('');
  const [organizationType, setOrganizationType] = useState('Local Business');
  const [contactName, setContactName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [supportType, setSupportType] = useState('Skills / Career Guidance');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await submit(
      {
        type: 'partner',
        organizationName,
        organizationType,
        contactName,
        phoneOrEmail,
        supportType,
        message,
        website,
        turnstileToken,
      },
      () =>
        validatePartnerForm({
          organizationName,
          organizationType,
          contactName,
          phoneOrEmail,
          supportType,
          message,
        })
    );
    if (ok) {
      setOrganizationName('');
      setContactName('');
      setPhoneOrEmail('');
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <FormAlert status={state.status} message={state.message} />

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="part-website">Leave blank</label>
        <input
          id="part-website"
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
          <label htmlFor="part-org" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Organisation / School / Church Name *
          </label>
          <input
            id="part-org"
            type="text"
            required
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
          />
          <FieldError error={state.fieldErrors.organizationName} />
        </div>
        <div>
          <label htmlFor="part-type" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Organisation Type
          </label>
          <select
            id="part-type"
            value={organizationType}
            onChange={(e) => setOrganizationType(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 min-h-[48px]"
          >
            <option value="Local Business">Local Business</option>
            <option value="School">School</option>
            <option value="Church / Faith Community">Church / Faith Community</option>
            <option value="Government / Municipality">Government / Municipality</option>
            <option value="Fellow NPO / Community Group">Fellow NPO / Community Group</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="part-contact" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Contact Person Name *
          </label>
          <input
            id="part-contact"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
          />
          <FieldError error={state.fieldErrors.contactName} />
        </div>
        <div>
          <label htmlFor="part-phone-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Phone Number or Email *
          </label>
          <input
            id="part-phone-email"
            type="text"
            required
            value={phoneOrEmail}
            onChange={(e) => setPhoneOrEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
          />
          <FieldError error={state.fieldErrors.phoneOrEmail} />
        </div>
      </div>

      <div>
        <label htmlFor="part-support" className="block text-sm font-semibold text-slate-900 mb-1.5">
          Area of Collaboration
        </label>
        <select
          id="part-support"
          value={supportType}
          onChange={(e) => setSupportType(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 min-h-[48px]"
        >
          <option value="Skills / Career Guidance">Skills &amp; Career Guidance</option>
          <option value="School / Learner Support">School &amp; Learner Support</option>
          <option value="Sponsorship or Materials">Sponsorship or Practical Materials</option>
          <option value="Safe Venue / Community Event">Safe Venue / Community Event</option>
          <option value="Other Partnership">Other Partnership</option>
        </select>
      </div>

      <div>
        <label htmlFor="part-msg" className="block text-sm font-semibold text-slate-900 mb-1.5">
          How would you like to partner? *
        </label>
        <textarea
          id="part-msg"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900"
        />
        <FieldError error={state.fieldErrors.message} />
      </div>

      <TurnstileWidget onToken={setTurnstileToken} />

      <button
        type="submit"
        disabled={state.status === 'submitting'}
        className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 disabled:opacity-60 min-h-[48px]"
      >
        {state.status === 'submitting' ? 'Sending...' : 'Send Partnership Inquiry'}
      </button>
    </form>
  );
}
