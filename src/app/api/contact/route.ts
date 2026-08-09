import { NextResponse } from 'next/server';
import { sendEnquiryEmail } from '@/lib/email';
import { clientKey, isRateLimited } from '@/lib/rate-limit';

/*
 * Contact submissions land here and are emailed to CONTACT_TO.
 *
 * Two things guard the endpoint, because anything public that sends mail will
 * eventually be pointed at someone's inbox: a honeypot field the form leaves
 * empty, and a per-IP flood cap. Neither is airtight — see rate-limit.ts.
 *
 * Every accepted enquiry is also logged before the send, so a failure at the
 * mail provider costs a notification but never the lead itself.
 */

type Payload = {
  name?: unknown;
  phone?: unknown;
  message?: unknown;
  locale?: unknown;
  /** Honeypot. A real visitor cannot see this field, so anything in it is a bot. */
  company?: unknown;
};

const LIMITS = { name: 80, phone: 20, message: 1200 } as const;

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  // Answer the bot with a plain success; telling it why it failed only helps it.
  if (clean(body.company, 100)) {
    return NextResponse.json({ ok: true });
  }

  if (isRateLimited(clientKey(request))) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  const name = clean(body.name, LIMITS.name);
  const phone = clean(body.phone, LIMITS.phone);
  const message = clean(body.message, LIMITS.message);

  // Name and phone are the only fields the form marks required.
  if (!name || !phone) {
    return NextResponse.json({ error: 'missing_fields' }, { status: 422 });
  }

  // A Saudi mobile arrives as 05XXXXXXXX or +9665XXXXXXXX; accept either, plus
  // spaces and dashes, and reject anything that is clearly not a number.
  if (!/^[+\d][\d\s-]{7,19}$/.test(phone)) {
    return NextResponse.json({ error: 'invalid_phone' }, { status: 422 });
  }

  const locale = body.locale === 'en' ? 'en' : 'ar';
  const enquiry = { name, phone, message, locale } as const;

  console.info('[contact] new enquiry', { ...enquiry, at: new Date().toISOString() });

  try {
    await sendEnquiryEmail(enquiry);
  } catch (error) {
    // The lead is already in the log above; surface the failure so the visitor
    // is offered WhatsApp instead of being told it went through.
    console.error('[contact] email delivery failed', error);
    return NextResponse.json({ error: 'delivery_failed' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
