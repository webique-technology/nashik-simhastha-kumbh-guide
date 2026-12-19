import { NextResponse } from 'next/server';

const ALLOWED = ['name', 'phone', 'email', 'message', 'address', 'members', 'date', 'city', 'subject', 'type', 'listing'];

/**
 * Receives enquiries and QR band requests.
 * Set LEAD_WEBHOOK_URL (Google Sheets webhook, CRM, Zapier, Make...) to forward them.
 * Without it the lead is logged on the server so nothing breaks in development.
 */
export async function POST(request) {
  try {
    const body = await request.json();

    // honeypot: bots fill the hidden field, people never see it
    if (body.company) return NextResponse.json({ ok: true });

    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    if (name.length < 2) return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 });
    if (!/^[0-9+\-\s()]{8,16}$/.test(phone))
      return NextResponse.json({ ok: false, error: 'Please enter a valid phone number.' }, { status: 400 });

    const lead = { receivedAt: new Date().toISOString() };
    for (const key of ALLOWED) {
      if (body[key] != null) lead[key] = String(body[key]).slice(0, 1000);
    }

    const hook = process.env.LEAD_WEBHOOK_URL;
    if (hook) {
      const res = await fetch(hook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error('Webhook failed');
    } else {
      console.log('[lead]', lead);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ ok: false, error: 'Could not send your request. Please try again.' }, { status: 500 });
  }
}
