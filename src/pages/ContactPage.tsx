import React, { useState } from 'react';
import { EnvelopeSimple, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useFormSubmit } from '../hooks/useFormSubmit';
import { validateContactForm } from '../utils/validation';
import { FieldError, FormAlert } from '../components/FormFeedback';
import { TurnstileWidget } from '../components/TurnstileWidget';
import { AnimatedHeadline } from '../components/MotionPrimitives';

export function ContactPage() {
  const { language, t } = useLanguage();
  const { state, submit } = useFormSubmit();

  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await submit(
      {
        type: 'contact',
        name,
        phoneOrEmail,
        topic,
        message,
        website,
        turnstileToken,
      },
      () => validateContactForm({ name, phoneOrEmail, topic, message })
    );
    if (ok) {
      setName('');
      setPhoneOrEmail('');
      setMessage('');
    }
  };

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            {siteConfig.contact.locationShort}
          </p>
          <AnimatedHeadline
            text={language === 'zu' ? 'Xhumana Nathi' : 'Contact Us'}
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-3 max-w-3xl"
          />
          <p className="mt-4 text-lg text-slate-700 max-w-2xl leading-relaxed">
            Reach {siteConfig.founder.name} ({siteConfig.founder.role}) directly by phone, WhatsApp, email, or the message form below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-5">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Direct Community Contact
              </h2>

              <div className="space-y-4 text-base text-slate-700">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-slate-800 shrink-0 mt-1" weight="duotone" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Phone</p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-slate-800 underline underline-offset-2 hover:text-sky-700"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <EnvelopeSimple className="h-5 w-5 text-slate-800 shrink-0 mt-1" weight="duotone" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Email</p>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="text-slate-800 underline underline-offset-2 hover:text-sky-700 break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-slate-800 shrink-0 mt-1" weight="duotone" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Location</p>
                    <p>{siteConfig.contact.locationFull}</p>
                    <a
                      href={siteConfig.contact.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1 text-sm font-semibold text-slate-900 underline underline-offset-2 hover:text-sky-700"
                    >
                      {t.common.openMap}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-5 py-3.5 text-base font-semibold text-white min-h-[48px]"
                >
                  <WhatsappLogo className="h-5 w-5 transition-transform group-hover:scale-110" weight="fill" aria-hidden="true" />
                  <span>{t.common.whatsappChat}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <h2 className="font-display text-2xl font-bold text-slate-900">Send a Message</h2>

            <FormAlert status={state.status} message={state.message} />

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Leave blank</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                Your Name *
              </label>
              <input
                id="contact-name"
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
                <label htmlFor="contact-phone-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Phone Number or Email *
                </label>
                <input
                  id="contact-phone-email"
                  type="text"
                  required
                  placeholder="064 011 2941 or name@email.com"
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 min-h-[48px]"
                />
                <FieldError error={state.fieldErrors.phoneOrEmail} />
              </div>
              <div>
                <label htmlFor="contact-topic" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 min-h-[48px]"
                >
                  <option value="General Question">General Question</option>
                  <option value="Parent / Guardian Inquiry">Parent or Guardian Inquiry</option>
                  <option value="Donations & Materials">Donations &amp; Materials</option>
                  <option value="Partnerships">Partnerships</option>
                  <option value="Child Safeguarding Concern">Child Safeguarding Concern</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-sm font-semibold text-slate-900 mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-msg"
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
              {state.status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
