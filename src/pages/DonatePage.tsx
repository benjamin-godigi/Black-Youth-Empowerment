import React, { useState } from 'react';
import { Bank, CreditCard, EnvelopeSimple, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { getPayfastConfig, siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedHeadline } from '../components/MotionPrimitives';
import { MediaFrame } from '../components/MediaFrame';

export function DonatePage() {
  const { language, t } = useLanguage();
  const payfast = getPayfastConfig();
  const banking = siteConfig.donate.banking;
  const [selectedAmount, setSelectedAmount] = useState<string>('100');

  const returnBase = typeof window !== 'undefined' ? window.location.origin : '';

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 watercolour-edge-wash">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Support Umlazi Youth
              </p>
              <AnimatedHeadline
                text={language === 'zu' ? 'Sekela Intsha Yethu' : 'Support Our Youth'}
                className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-3 max-w-3xl"
              />
              <p className="mt-4 text-lg text-slate-700 max-w-2xl leading-relaxed">
                Every contribution helps Black Youth Empowerment keep safe community mentorship, school encouragement, and practical skills accessible to young people in Umlazi U Section.
              </p>
            </div>
            <div className="lg:col-span-5">
              <MediaFrame
                src="/src/assets/images/donate_school_supplies_1796277922764.jpg"
                alt="School backpacks, exercise books, and stationery starter kits prepared for youth distribution"
                demoLabel="SAMPLE VISUAL"
                caption="Example of practical learning supplies and student kits supported by community generosity."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Direct EFT Banking Block */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Bank className="h-6 w-6 text-slate-800 shrink-0" weight="duotone" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Direct EFT Bank Transfer
                </h2>
              </div>
              {!banking.isConfigured && (
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-0.5">
                  DEMO
                </span>
              )}
            </div>

            {banking.isConfigured ? (
              <dl className="divide-y divide-slate-200 text-sm sm:text-base">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-600">Account Name</dt>
                  <dd className="font-semibold text-slate-900 text-right">{banking.accountName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-600">Bank</dt>
                  <dd className="font-semibold text-slate-900 text-right">{banking.bankName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-600">Account Number</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums text-right">{banking.accountNumber}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-600">Branch Code</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums text-right">{banking.branchCode}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-600">Account Type</dt>
                  <dd className="font-semibold text-slate-900 text-right">{banking.accountType}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-600">Reference</dt>
                  <dd className="font-semibold text-slate-900 text-right">{banking.referenceHint}</dd>
                </div>
              </dl>
            ) : (
              <div className="space-y-4">
                <p className="text-base text-slate-700 leading-relaxed">
                  For donor safety and transparency, official NPO bank account details will appear here once confirmed by {siteConfig.founder.name}.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  If you would like to donate funds or practical items (stationery, learning materials, or skills resources), please contact {siteConfig.founder.name} directly using the verified channels below:
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-4 py-3 text-sm font-semibold text-white min-h-[44px]"
                  >
                    <WhatsappLogo className="h-4 w-4" weight="fill" aria-hidden="true" />
                    <span>{t.common.whatsappChat}</span>
                  </a>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 min-h-[44px]"
                  >
                    <Phone className="h-4 w-4" weight="duotone" aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 min-h-[44px]"
                  >
                    <EnvelopeSimple className="h-4 w-4" weight="duotone" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>
              </div>
            )}

            {siteConfig.registration.section18aApproved && (
              <p className="text-xs sm:text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                Section 18A tax certificates are available on request.
              </p>
            )}
          </div>

          {/* PayFast-Ready Card Donation Block */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CreditCard className="h-6 w-6 text-slate-800 shrink-0" weight="duotone" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Online Payment (PayFast)
                </h2>
              </div>
              {!payfast.enabled && (
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-0.5">
                  DEMO PREVIEW
                </span>
              )}
            </div>

            <p className="text-base text-slate-700 leading-relaxed">
              Support our work securely via South African Instant EFT, card, or SnapScan through PayFast once online merchant verification is active.
            </p>

            <div>
              <p className="text-sm font-semibold text-slate-900 mb-2">Choose an amount (ZAR)</p>
              <div className="grid grid-cols-4 gap-2" role="group" aria-label="Donation amount options">
                {['50', '100', '250', '500'].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedAmount(amt)}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-semibold tabular-nums min-h-[44px] transition-colors ${
                      selectedAmount === amt
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    R{amt}
                  </button>
                ))}
              </div>
            </div>

            {payfast.enabled ? (
              <form action={payfast.actionUrl} method="post" className="pt-2 space-y-3">
                <input type="hidden" name="merchant_id" value={payfast.merchantId} />
                <input type="hidden" name="merchant_key" value={payfast.merchantKey} />
                <input type="hidden" name="amount" value={selectedAmount} />
                <input type="hidden" name="item_name" value="Black Youth Empowerment Support" />
                <input type="hidden" name="return_url" value={`${returnBase}/donate`} />
                <input type="hidden" name="cancel_url" value={`${returnBase}/donate`} />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 min-h-[48px]"
                >
                  Donate R{selectedAmount} via PayFast
                </button>
              </form>
            ) : (
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full inline-flex items-center justify-center rounded-xl bg-slate-200 px-6 py-3.5 text-base font-semibold text-slate-600 cursor-not-allowed min-h-[48px]"
                >
                  PayFast R{selectedAmount} Checkout (Demo — Awaiting Merchant Key)
                </button>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong>Demo notice:</strong> Online card payments are disabled until the organisation’s PayFast merchant ID and key are connected. Please contact Miss NY Shabalala directly to support safely.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
