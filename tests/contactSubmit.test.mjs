import test from 'node:test';
import assert from 'node:assert/strict';
import { submitContact } from '../src/lib/contactSubmit.ts';

const basePayload = {
  fullName: 'Test User',
  companyName: 'Test Co',
  designation: '',
  email: 'test@example.com',
  selectedTypes: ['Custom Software'],
  budget: '£5,000 – £15,000',
  brief: 'A sufficiently long test brief for submission.',
  website: '',
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

test('success: returns ok with server ref only after API accepts', async () => {
  const fetchImpl = async () => jsonResponse({ ok: true, ref: 'HMT-123456' });
  const result = await submitContact(basePayload, fetchImpl);
  assert.deepEqual(result, { ok: true, ref: 'HMT-123456' });
});

test('success: generates a ref when server omits one', async () => {
  const fetchImpl = async () => jsonResponse({ ok: true });
  const result = await submitContact(basePayload, fetchImpl);
  assert.equal(result.ok, true);
  if (result.ok) assert.match(result.ref, /^HMT-\d{6}$/);
});

test('failure: HTTP 200 with ok:false returns error, never success', async () => {
  const fetchImpl = async () => jsonResponse({ ok: false, error: 'Validation failed.' });
  const result = await submitContact(basePayload, fetchImpl);
  assert.deepEqual(result, { ok: false, error: 'Validation failed.' });
});

test('failure: HTTP 500 returns generic error, never success', async () => {
  const fetchImpl = async () => jsonResponse({ ok: false }, 500);
  const result = await submitContact(basePayload, fetchImpl);
  assert.equal(result.ok, false);
  if (!result.ok) assert.match(result.error, /could not send your message/i);
});

test('failure: network throw returns network error, never success', async () => {
  const fetchImpl = async () => {
    throw new Error('boom');
  };
  const result = await submitContact(basePayload, fetchImpl);
  assert.equal(result.ok, false);
  if (!result.ok) assert.match(result.error, /network error/i);
});

test('posts to /api/contact as JSON with the payload', async () => {
  let seen;
  const fetchImpl = async (url, init) => {
    seen = { url, init };
    return jsonResponse({ ok: true, ref: 'HMT-999999' });
  };
  await submitContact(basePayload, fetchImpl);
  assert.equal(seen.url, '/api/contact');
  assert.equal(seen.init.method, 'POST');
  assert.equal(seen.init.headers['content-type'], 'application/json');
  assert.deepEqual(JSON.parse(seen.init.body), basePayload);
});