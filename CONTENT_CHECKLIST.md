# Client Content & Verification Checklist — Black Youth Empowerment

Before publishing the website for public use, please gather and confirm the following items with **Miss NY Shabalala**:

## 1. Legal & Registration Details
- [ ] **DSD NPO Registration Number**: Once received, add it to `src/config/siteConfig.ts` (`registration.npoNumber`). Until then, the website safely hides any registration number field.
- [ ] **SARS Section 18A Status**: Confirm whether the NPO holds Section 18A tax-exempt donor receipt status (`registration.section18aApproved` in `src/config/siteConfig.ts`).
- [ ] **Exact Physical Venue / Meeting Address**: Currently displays *"Umlazi, U Section, Durban, KwaZulu-Natal"* (as printed on the flyer). Confirm if a specific street address, school hall, or community centre should be listed.

## 2. Banking & Online Donations
- [ ] **Verified NPO Bank Account Details**: Obtain official bank confirmation letter and enter `accountName`, `bankName`, `accountNumber`, `branchCode`, and `accountType` in `src/config/siteConfig.ts` -> set `donate.banking.isConfigured = true`.
- [ ] **PayFast Merchant Setup**: Register a PayFast non-profit merchant account and add `VITE_PAYFAST_MERCHANT_ID` and `VITE_PAYFAST_MERCHANT_KEY` to hosting environment variables (`VITE_PAYFAST_SANDBOX="false"` for live payments).

## 3. Logo & Real Community Photography
- [ ] **Standalone High-Resolution Logo**: The circular badge (`public/assets/logo.png`) was cleanly extracted from the supplied flyer (`brk-491657ed...jpg`). If Miss Shabalala has the original vector (SVG/EPS) or high-res PNG logo file, replace `public/assets/logo.png`.
- [ ] **Real Community Photos (Consent Required)**: Replace or populate photo slots in `src/config/siteConfig.ts` (`newsAndUpdates`) and `src/pages/WhatWeDoPage.tsx` only with real photos where written parent/guardian consent is stored on file.

## 4. Programme & Schedule Details
- [ ] **Specific Session Times / Days**: The site intentionally avoids inventing schedules or programme names. Add meeting days/times or specific programme names once confirmed by Miss Shabalala.

## 5. Language Review (isiZulu)
- [ ] **Native isiZulu Speaker Review**: All isiZulu translations in `src/i18n/translations.ts` and `src/config/siteConfig.ts` are community-oriented drafts and **must be reviewed by a fluent isiZulu speaker** from Umlazi before final sign-off.

## 6. Social Links & Email Delivery
- [ ] **Facebook / Social Media URLs**: Add verified official pages to `src/config/siteConfig.ts` (`social.facebookUrl`, `social.instagramUrl`).
- [ ] **Form Email Delivery (`RESEND_API_KEY`)**: Confirm `Snolwazi059@gmail.com` is monitored and add `RESEND_API_KEY` (and optional Cloudflare Turnstile keys) in deployment environment variables so online form submissions arrive directly in her inbox.

## 7. Governance Policy Review
- [ ] **Privacy Policy (POPIA Draft)** (`/privacy-policy`): Review `src/pages/PrivacyPolicyPage.tsx` with leadership/legal advisor and remove the *"Draft Policy"* notice once adopted.
- [ ] **Child Safeguarding Policy (Draft)** (`/child-safeguarding`): Review `src/pages/ChildSafeguardingPage.tsx` with board/community leadership and remove the *"Draft Policy"* notice once adopted.
