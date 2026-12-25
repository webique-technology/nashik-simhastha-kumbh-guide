import { NextResponse } from 'next/server';
import { createTranslator, getDictionary } from '@/lib/dictionary';
import { getServerLocale } from '@/lib/i18n-server';
import { isValidLocale } from '@/lib/i18n';

const ALLOWED = ['name', 'phone', 'email', 'message', 'address', 'members', 'date', 'city', 'subject', 'type', 'listing'];

/**
 * Receives enquiries and QR band requests.
 * Set LEAD_WEBHOOK_URL (Google Sheets webhook, CRM, Zapier, Make...) to forward them.
 * Without it the lead is logged on the server so nothing breaks in development.
 */
export async function POST(request) {
  let t = createTranslator(getDictionary(getServerLocale()));
  try {
    const body = await request.json();
    if (isValidLocale(body?.locale)) {
      t = createTranslator(getDictionary(body.locale));
    }

    // honeypot: bots fill the hidden field, people never see it
    if (body.company) return NextResponse.json({ ok: true });

    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    if (name.length < 2) return NextResponse.json({ ok: false, error: t('api.lead.nameRequired') }, { status: 400 });
    if (!/^[0-9+\-\s()]{8,16}$/.test(phone))
      return NextResponse.json({ ok: false, error: t('api.lead.phoneInvalid') }, { status: 400 });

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
  } catch {
    return NextResponse.json({ ok: false, error: t('api.lead.failed') }, { status: 500 });
  }
}
