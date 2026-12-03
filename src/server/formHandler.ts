import {
  cleanText,
  isHoneypotTriggered,
  validateAnySubmission,
} from '../utils/validation.ts';
import type { AnyFormPayload } from '../utils/validation.ts';

export interface HandlerResult {
  status: number;
  body: {
    ok: boolean;
    message: string;
    errors?: Record<string, string>;
    deliveryMode?: 'resend' | 'webhook' | 'preview-log' | 'honeypot';
  };
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const ipBuckets = new Map<string, number[]>();

export function isRateLimited(ip: string, now = Date.now()): boolean {
  const key = ip || 'unknown';
  const prev = (ipBuckets.get(key) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(key, prev);
    return true;
  }
  prev.push(now);
  ipBuckets.set(key, prev);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatSubmissionEmail(payload: AnyFormPayload): {
  subject: string;
  text: string;
  html: string;
} {
  const rows: Array<[string, string]> = [];

  if (payload.type === 'join') {
    rows.push(['Form Type', 'Parent / Guardian Youth Registration']);
    rows.push(['Parent / Guardian', cleanText(payload.guardianName, 160)]);
    rows.push(['Relationship', cleanText(payload.relationship, 80)]);
    rows.push(['Phone / WhatsApp', cleanText(payload.phone, 40)]);
    rows.push(['Email', cleanText(payload.email, 160) || 'Not provided']);
    rows.push(['Young Person First Name', cleanText(payload.youthFirstName, 120)]);
    rows.push(['Age Group', cleanText(payload.youthAgeGroup, 40)]);
    rows.push(['Section / Area', cleanText(payload.area, 120)]);
    rows.push(['Focus Interest', cleanText(payload.focusInterest, 120)]);
    rows.push(['Notes', cleanText(payload.notes, 1000) || 'None']);
    rows.push(['POPIA Parental Consent', payload.parentConsent ? 'Confirmed' : 'Missing']);
  } else if (payload.type === 'contact') {
    rows.push(['Form Type', 'Website Contact Message']);
    rows.push(['Name', cleanText(payload.name, 160)]);
    rows.push(['Phone or Email', cleanText(payload.phoneOrEmail, 160)]);
    rows.push(['Topic', cleanText(payload.topic, 120)]);
    rows.push(['Message', cleanText(payload.message, 2000)]);
  } else if (payload.type === 'volunteer') {
    rows.push(['Form Type', 'Volunteer Offer']);
    rows.push(['Name', cleanText(payload.name, 160)]);
    rows.push(['Phone / WhatsApp', cleanText(payload.phone, 40)]);
    rows.push(['Email', cleanText(payload.email, 160) || 'Not provided']);
    rows.push(['Area', cleanText(payload.area, 120)]);
    rows.push(['Skills / Role', cleanText(payload.skillsOrRole, 300)]);
    rows.push(['Availability', cleanText(payload.availability, 120)]);
    rows.push(['Notes', cleanText(payload.message, 1000) || 'None']);
    rows.push(['Child Safeguarding Agreement', payload.safeguardingAgree ? 'Confirmed' : 'Missing']);
  } else {
    rows.push(['Form Type', 'Partner / Sponsor Inquiry']);
    rows.push(['Organisation', cleanText(payload.organizationName, 200)]);
    rows.push(['Type', cleanText(payload.organizationType, 120)]);
    rows.push(['Contact Person', cleanText(payload.contactName, 160)]);
    rows.push(['Phone or Email', cleanText(payload.phoneOrEmail, 160)]);
    rows.push(['Support Area', cleanText(payload.supportType, 160)]);
    rows.push(['Message', cleanText(payload.message, 2000)]);
  }

  const subjectPrefix = '[BYE Umlazi Website]';
  const title = rows[0]?.[1] || 'Website Submission';
  const subject = `${subjectPrefix} ${title}`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#111827;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#374151;white-space:pre-wrap;">${escapeHtml(v)}</td></tr>`
    )
    .join('');

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:16px;">
      <h2 style="color:#111827;margin-bottom:12px;">${escapeHtml(title)}</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;">
        ${htmlRows}
      </table>
    </div>
  `;

  return { subject, text, html };
}

async function verifyTurnstile(token: string, secretKey: string, ip: string): Promise<boolean> {
  if (!secretKey) return true;
  if (!token) return false;

  const form = new URLSearchParams();
  form.set('secret', secretKey);
  form.set('response', token);
  if (ip) form.set('remoteip', ip);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

export async function handleFormSubmission(
  rawBody: unknown,
  clientIp = ''
): Promise<HandlerResult> {
  if (isRateLimited(clientIp)) {
    return {
      status: 429,
      body: {
        ok: false,
        message: 'Too many submissions in a short time. Please wait a few minutes or call 064 011 2941.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return {
      status: 400,
      body: { ok: false, message: 'Invalid request body.' },
    };
  }

  const record = rawBody as Record<string, unknown>;

  if (isHoneypotTriggered(record.website)) {
    return {
      status: 200,
      body: {
        ok: true,
        deliveryMode: 'honeypot',
        message: 'Thank you. Your submission has been received.',
      },
    };
  }

  const validation = validateAnySubmission(record);
  if (!validation.valid) {
    return {
      status: 400,
      body: {
        ok: false,
        message: 'Please correct the highlighted fields and try again.',
        errors: validation.errors,
      },
    };
  }

  const turnstileSecret = (process.env.TURNSTILE_SECRET_KEY || '').trim();
  if (turnstileSecret) {
    const token = cleanText(record.turnstileToken, 2048);
    const verified = await verifyTurnstile(token, turnstileSecret, clientIp);
    if (!verified) {
      return {
        status: 400,
        body: {
          ok: false,
          message: 'Please complete the spam verification check and try again.',
        },
      };
    }
  }

  const payload = record as unknown as AnyFormPayload;
  const emailContent = formatSubmissionEmail(payload);
  const recipient = (process.env.CONTACT_RECIPIENT_EMAIL || 'Snolwazi059@gmail.com').trim();
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  const resendFrom = (
    process.env.RESEND_FROM_EMAIL || 'Black Youth Empowerment <onboarding@resend.dev>'
  ).trim();
  const webhookUrl = (process.env.FORM_WEBHOOK_URL || '').trim();

  if (resendKey) {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: resendFrom,
        to: [recipient],
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      }),
    });

    if (!resendRes.ok) {
      return {
        status: 502,
        body: {
          ok: false,
          message:
            'Could not deliver email right now. Please contact Miss NY Shabalala directly on WhatsApp or phone at 064 011 2941.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        deliveryMode: 'resend',
        message:
          'Thank you. Your details have been sent to Black Youth Empowerment (Miss NY Shabalala).',
      },
    };
  }

  if (webhookUrl) {
    const webhookRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipient,
        subject: emailContent.subject,
        text: emailContent.text,
      }),
    });

    if (!webhookRes.ok) {
      return {
        status: 502,
        body: {
          ok: false,
          message:
            'Could not deliver submission right now. Please WhatsApp or call 064 011 2941.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        deliveryMode: 'webhook',
        message: 'Thank you. Your message has been forwarded to Black Youth Empowerment.',
      },
    };
  }

  // Preview / unconfigured transport fallback: validates cleanly and logs type only (no PII in logs)
  console.info(`[BYE Form] Validated ${payload.type} submission (email transport not yet configured via RESEND_API_KEY).`);
  return {
    status: 200,
    body: {
      ok: true,
      deliveryMode: 'preview-log',
      message:
        'Thank you. Your details have been validated and received. For urgent enquiries, you can also WhatsApp 064 011 2941.',
    },
  };
}
