export interface ContactPayload {
  fullName: string;
  companyName: string;
  designation: string;
  email: string;
  selectedTypes: string[];
  budget: string;
  brief: string;
  website: string;
}

export type SubmitResult = { ok: true; ref: string } | { ok: false; error: string };

const GENERIC_ERROR =
  'We could not send your message right now. Please email us directly at inquiry@hmarttraders.uk.';
const NETWORK_ERROR =
  'Network error — we could not send your message. Please check your connection and try again, or email inquiry@hmarttraders.uk.';

/**
 * Submit the contact form to the server API.
 * Returns ok:true only after the API confirms the email was accepted.
 * On any failure (HTTP error, ok:false, or network error) returns ok:false with a message.
 */
export async function submitContact(
  payload: ContactPayload,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  let response: Response;
  try {
    response = await fetchImpl('/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, error: NETWORK_ERROR };
  }

  let data: { ok?: boolean; ref?: string; error?: string } = {};
  try {
    data = (await response.json()) as typeof data;
  } catch {
    data = {};
  }

  if (!response.ok || !data.ok) {
    return { ok: false, error: data.error || GENERIC_ERROR };
  }

  return { ok: true, ref: data.ref || `HMT-${String(Date.now()).slice(-6)}` };
}