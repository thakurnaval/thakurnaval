import { LEAD_ENDPOINT_URL } from '../../constants';

/**
 * Sends a lead to the Apps Script endpoint and resolves only once the script has confirmed it.
 *
 * A FormData body with no custom headers is a "simple" CORS request, so there is no preflight.
 * Apps Script replies through a redirect to script.googleusercontent.com, which lets any origin
 * read the reply. When the script throws, Google serves an error page that can't be read
 * cross-origin, so fetch rejects. The promise therefore rejects when the network fails, the
 * request times out, the script errors or replies with an HTML page, or it replies
 * {"result": "error"}; callers show their error state instead of telling the visitor it worked.
 */
export async function submitLead(form: FormData): Promise<void> {
  const res = await fetch(LEAD_ENDPOINT_URL, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Lead endpoint returned HTTP ${res.status}`);
  // The script's own replies are JSON or text; an HTML page is Google's error or "script
  // completed but did not return anything" page, so the lead can't be confirmed.
  if ((res.headers.get('content-type') ?? '').includes('text/html')) {
    throw new Error('Lead endpoint replied with an HTML error page');
  }
  // Today the script replies with the text "Success" (checked 14 Dec 2026). Accept any reply
  // that doesn't report an error, as text or as JSON {"result": "error"}.
  const text = await res.text();
  let reply: unknown = text;
  try {
    reply = JSON.parse(text);
  } catch {
    /* plain text */
  }
  const failed = typeof reply === 'string'
    ? /\berror\b/i.test(reply)
    : !!reply && typeof reply === 'object' && (reply as { result?: unknown }).result === 'error';
  if (failed) throw new Error('Lead endpoint reported an error');
}
