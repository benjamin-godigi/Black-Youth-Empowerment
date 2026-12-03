import test from 'node:test';
import assert from 'node:assert/strict';
import { formatSubmissionEmail, handleFormSubmission } from './formHandler';

test('formatSubmissionEmail escapes HTML tags safely', () => {
  const email = formatSubmissionEmail({
    type: 'contact',
    name: 'Test <script>alert(1)</script>',
    phoneOrEmail: '0640112941',
    topic: 'General',
    message: 'Hello community leadership, testing safe formatting.',
  });
  assert.ok(!email.html.includes('<script>'));
  assert.ok(email.html.includes('&lt;script&gt;'));
});

test('handleFormSubmission rejects invalid join payload with 400', async () => {
  const res = await handleFormSubmission(
    {
      type: 'join',
      guardianName: 'Parent',
      phone: '0640112941',
      youthFirstName: 'Child',
      youthAgeGroup: '13-15',
      area: 'Umlazi U Section',
      parentConsent: false,
    },
    '10.0.0.1'
  );
  assert.equal(res.status, 400);
  assert.equal(res.body.ok, false);
  assert.ok(res.body.errors?.parentConsent);
});

test('handleFormSubmission silently accepts honeypot spam without forwarding', async () => {
  const res = await handleFormSubmission(
    {
      type: 'contact',
      name: 'Bot',
      phoneOrEmail: 'bot@example.com',
      message: 'Spam message here',
      website: 'https://buy-now.example',
    },
    '10.0.0.2'
  );
  assert.equal(res.status, 200);
  assert.equal(res.body.deliveryMode, 'honeypot');
});
