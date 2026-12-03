import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isHoneypotTriggered,
  normalizeWhatsAppDigits,
  validateAnySubmission,
  validateContactForm,
  validateJoinForm,
  validatePartnerForm,
  validateVolunteerForm,
} from './validation';

test('normalizeWhatsAppDigits converts local South African number to 27 format', () => {
  assert.equal(normalizeWhatsAppDigits('064 011 2941'), '27640112941');
  assert.equal(normalizeWhatsAppDigits('+27 64 011 2941'), '27640112941');
});

test('isHoneypotTriggered rejects filled hidden spam fields', () => {
  assert.equal(isHoneypotTriggered(''), false);
  assert.equal(isHoneypotTriggered('   '), false);
  assert.equal(isHoneypotTriggered('https://spam.example'), true);
});

test('validateJoinForm enforces parental POPIA consent and valid phone', () => {
  const missingConsent = validateJoinForm({
    guardianName: 'Nomsa Dlamini',
    relationship: 'Mother',
    phone: '0640112941',
    youthFirstName: 'Sipho',
    youthAgeGroup: '13-15',
    area: 'Umlazi U Section',
    focusInterest: 'Staying in School',
    parentConsent: false,
  });
  assert.equal(missingConsent.valid, false);
  assert.ok(missingConsent.errors.parentConsent);

  const valid = validateJoinForm({
    guardianName: 'Nomsa Dlamini',
    relationship: 'Mother',
    phone: '064 011 2941',
    email: 'nomsa@example.com',
    youthFirstName: 'Sipho',
    youthAgeGroup: '13-15',
    area: 'Umlazi U Section',
    focusInterest: 'Staying in School',
    parentConsent: true,
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateContactForm checks valid phone/email and minimum message length', () => {
  const bad = validateContactForm({
    name: 'Thabo',
    phoneOrEmail: 'not-valid',
    topic: 'General',
    message: 'Hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.phoneOrEmail);
  assert.ok(bad.errors.message);

  const good = validateContactForm({
    name: 'Thabo Mkhize',
    phoneOrEmail: '0821234567',
    topic: 'General Question',
    message: 'Hello Miss Shabalala, I would like to ask about youth mentorship in U Section.',
  });
  assert.equal(good.valid, true);
});

test('validateVolunteerForm requires safeguarding agreement', () => {
  const noAgree = validateVolunteerForm({
    name: 'Zinhle Cele',
    phone: '0735551234',
    area: 'Umlazi V Section',
    skillsOrRole: 'Homework tutoring and netball coaching',
    availability: 'Weekends',
    safeguardingAgree: false,
  });
  assert.equal(noAgree.valid, false);
  assert.ok(noAgree.errors.safeguardingAgree);

  const valid = validateVolunteerForm({
    name: 'Zinhle Cele',
    phone: '0735551234',
    area: 'Umlazi V Section',
    skillsOrRole: 'Homework tutoring and netball coaching',
    availability: 'Weekends',
    safeguardingAgree: true,
  });
  assert.equal(valid.valid, true);
});

test('validatePartnerForm validates organisation and contact details', () => {
  const res = validatePartnerForm({
    organizationName: 'Umlazi High School',
    organizationType: 'School',
    contactName: 'Mr Khumalo',
    phoneOrEmail: 'khumalo@school.org.za',
    supportType: 'Learner referrals',
    message: 'We would love to connect learners with your mentorship support.',
  });
  assert.equal(res.valid, true);
});

test('validateAnySubmission rejects unknown submission types', () => {
  const res = validateAnySubmission({ type: 'unknown' });
  assert.equal(res.valid, false);
});
