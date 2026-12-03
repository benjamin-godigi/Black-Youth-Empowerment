export type FormSubmissionType = 'join' | 'contact' | 'volunteer' | 'partner';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface JoinFormPayload {
  type: 'join';
  guardianName: string;
  relationship: string;
  phone: string;
  email?: string;
  youthFirstName: string;
  youthAgeGroup: string;
  area: string;
  focusInterest: string;
  notes?: string;
  parentConsent: boolean;
  website?: string; // honeypot
  turnstileToken?: string;
}

export interface ContactFormPayload {
  type: 'contact';
  name: string;
  phoneOrEmail: string;
  topic: string;
  message: string;
  website?: string;
  turnstileToken?: string;
}

export interface VolunteerFormPayload {
  type: 'volunteer';
  name: string;
  phone: string;
  email?: string;
  area: string;
  skillsOrRole: string;
  availability: string;
  message?: string;
  safeguardingAgree: boolean;
  website?: string;
  turnstileToken?: string;
}

export interface PartnerFormPayload {
  type: 'partner';
  organizationName: string;
  organizationType: string;
  contactName: string;
  phoneOrEmail: string;
  supportType: string;
  message: string;
  website?: string;
  turnstileToken?: string;
}

export type AnyFormPayload =
  | JoinFormPayload
  | ContactFormPayload
  | VolunteerFormPayload
  | PartnerFormPayload;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function cleanText(value: unknown, maxLen = 1000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidSouthAfricanOrIntlPhone(value: string): boolean {
  const digits = value.replace(/[\s\-().+]/g, '');
  return /^\d{9,15}$/.test(digits);
}

export function normalizeWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length === 10) {
    return `27${digits.slice(1)}`;
  }
  return digits;
}

export function isHoneypotTriggered(honeypotValue: unknown): boolean {
  return typeof honeypotValue === 'string' && honeypotValue.trim().length > 0;
}

export function validateJoinForm(input: Partial<JoinFormPayload>): ValidationResult {
  const errors: Record<string, string> = {};

  if (cleanText(input.guardianName).length < 2) {
    errors.guardianName = 'Please enter the parent or guardian full name.';
  }
  if (cleanText(input.relationship).length < 2) {
    errors.relationship = 'Please select your relationship to the young person.';
  }
  const phone = cleanText(input.phone);
  if (!isValidSouthAfricanOrIntlPhone(phone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (e.g. 064 011 2941).';
  }
  const email = cleanText(input.email);
  if (email.length > 0 && !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address, or leave it blank if you do not have one.';
  }
  if (cleanText(input.youthFirstName).length < 2) {
    errors.youthFirstName = 'Please enter the young person’s first name.';
  }
  if (cleanText(input.youthAgeGroup).length < 1) {
    errors.youthAgeGroup = 'Please choose an age group.';
  }
  if (cleanText(input.area).length < 2) {
    errors.area = 'Please enter your section or area (for example, Umlazi U Section).';
  }
  if (input.parentConsent !== true) {
    errors.parentConsent =
      'Parental or guardian consent is required before registering a young person under POPIA.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(input: Partial<ContactFormPayload>): ValidationResult {
  const errors: Record<string, string> = {};

  if (cleanText(input.name).length < 2) {
    errors.name = 'Please enter your name.';
  }
  const contact = cleanText(input.phoneOrEmail);
  if (!isValidEmail(contact) && !isValidSouthAfricanOrIntlPhone(contact)) {
    errors.phoneOrEmail = 'Please enter a valid phone number or email address so we can reply.';
  }
  if (cleanText(input.message).length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateVolunteerForm(input: Partial<VolunteerFormPayload>): ValidationResult {
  const errors: Record<string, string> = {};

  if (cleanText(input.name).length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!isValidSouthAfricanOrIntlPhone(cleanText(input.phone))) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  const email = cleanText(input.email);
  if (email.length > 0 && !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (cleanText(input.skillsOrRole).length < 3) {
    errors.skillsOrRole = 'Please share how you would like to help or mentor.';
  }
  if (input.safeguardingAgree !== true) {
    errors.safeguardingAgree =
      'Volunteers must agree to our Child Safeguarding principles and screening process.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePartnerForm(input: Partial<PartnerFormPayload>): ValidationResult {
  const errors: Record<string, string> = {};

  if (cleanText(input.organizationName).length < 2) {
    errors.organizationName = 'Please enter your school, church, business, or organisation name.';
  }
  if (cleanText(input.contactName).length < 2) {
    errors.contactName = 'Please enter a contact person name.';
  }
  const contact = cleanText(input.phoneOrEmail);
  if (!isValidEmail(contact) && !isValidSouthAfricanOrIntlPhone(contact)) {
    errors.phoneOrEmail = 'Please enter a valid phone number or email address.';
  }
  if (cleanText(input.message).length < 10) {
    errors.message = 'Please share a few details about how you would like to partner.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAnySubmission(payload: unknown): ValidationResult {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, errors: { form: 'Invalid submission payload.' } };
  }
  const record = payload as Record<string, unknown>;
  switch (record.type) {
    case 'join':
      return validateJoinForm(record as Partial<JoinFormPayload>);
    case 'contact':
      return validateContactForm(record as Partial<ContactFormPayload>);
    case 'volunteer':
      return validateVolunteerForm(record as Partial<VolunteerFormPayload>);
    case 'partner':
      return validatePartnerForm(record as Partial<PartnerFormPayload>);
    default:
      return { valid: false, errors: { form: 'Unsupported form submission type.' } };
  }
}
