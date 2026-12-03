# Black Youth Empowerment — Umlazi, Durban Website

Official community website for **Black Youth Empowerment** (Umlazi, U Section, Durban, KwaZulu-Natal, South Africa), founded and chaired by **Miss NY Shabalala**.

> *"We Fall, We Rise and We Move Stronger and Wiser Together."*

---

## Stack Choice & Architecture

- **Frontend**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (chosen over Astro to integrate cleanly with the project's full-stack Vite + Express runtime while maintaining static-first bundle sizes, semantic HTML, and zero heavy UI libraries).
- **Forms & Email Delivery**: All four forms (**Join / Register Interest**, **Contact**, **Volunteer**, **Partner**) validate both client-side and server-side (`src/utils/validation.ts` + `src/server/formHandler.ts`), include honeypot spam filtering and optional Cloudflare Turnstile verification, and submit to `/api/submit`.
  - **When deployed to Netlify (zero server management)**: `netlify.toml` automatically maps `/api/submit` to the serverless function `netlify/functions/submit-form.ts`.
  - **When run via Node/Express**: `server.ts` serves `/api/submit` alongside the compiled app on port `3000`.
  - **Email Transport**: Set `RESEND_API_KEY` and `CONTACT_RECIPIENT_EMAIL="Snolwazi059@gmail.com"` in your hosting environment variables to deliver every validated submission straight to the NPO's email inbox. An optional `FORM_WEBHOOK_URL` is also supported.

---

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` if you want to configure optional keys (Resend email API, Turnstile, PayFast):
   ```bash
   cp .env.example .env
   ```
3. Start the local server on port 3000:
   ```bash
   npm run dev
   ```
4. Run unit tests:
   ```bash
   npx tsx --test src/utils/validation.test.ts src/i18n/translations.test.ts src/server/formHandler.test.ts
   ```
5. Build for production:
   ```bash
   npm run build
   ```

---

## Editing Content & Settings (Non-Technical Guide)

All editable organisation settings live in **`src/config/siteConfig.ts`**:

- **Contact details** (`contact.phoneDisplay`, `contact.email`, `contact.locationFull`)
- **NPO Registration Number** (`registration.npoNumber`) — leave `""` to keep hidden; enter your DSD registration number to display it on About and Footer.
- **Section 18A Status** (`registration.section18aApproved`) — set to `true` only once SARS Section 18A approval is confirmed.
- **Banking / EFT Details** (`donate.banking`) — fill in the verified bank fields and set `isConfigured: true` to reveal the EFT banking table on `/donate`.
- **Social Links** (`social.facebookUrl`, `social.instagramUrl`) — leave `""` until active; add URLs to display them in the footer.
- **News & Gallery Updates** (`newsAndUpdates`) — add new community announcements or photo entries (with parent/guardian consent on file).
- **English / isiZulu Copy** — edit **`src/i18n/translations.ts`**.

---

## Enabling PayFast Online Donations

On `/donate`, the PayFast payment button remains safely disabled until merchant credentials are provided via environment variables:

```env
VITE_PAYFAST_MERCHANT_ID="your_merchant_id"
VITE_PAYFAST_MERCHANT_KEY="your_merchant_key"
VITE_PAYFAST_SANDBOX="false"
```

---

## Deploying to Netlify

1. Push this repository to GitHub/GitLab.
2. Create a new site in Netlify pointing to the repository (`netlify.toml` automatically sets `npm run build`, publish directory `dist`, and serverless functions in `netlify/functions`).
3. In **Netlify Site Settings -> Environment Variables**, add:
   - `RESEND_API_KEY`
   - `CONTACT_RECIPIENT_EMAIL=Snolwazi059@gmail.com`
   - Optional: `VITE_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY`, `VITE_PAYFAST_MERCHANT_ID` & `VITE_PAYFAST_MERCHANT_KEY`.
