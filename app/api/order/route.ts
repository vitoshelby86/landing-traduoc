import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const sha256 = (val: string) =>
  crypto.createHash('sha256').update(val.trim().toLowerCase()).digest('hex');

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      eventId,
      slug,
      productName,
      variant,
      quantity,
      totalPrice,
      name,
      phone,
      note,
      utm,
      fbp,
      fbc,
      sourceUrl,
      fbPixelId,
    } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: 'Thiếu họ tên hoặc số điện thoại' }, { status: 400 });
    }

    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '';
    const userAgent = req.headers.get('user-agent') || '';

    const sheetUrl = process.env.SHEET_WEBHOOK_URL;
    if (sheetUrl) {
      await fetch(sheetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          slug,
          productName,
          variant,
          quantity,
          totalPrice,
          name,
          phone,
          note: note || '',
          utm_source: utm?.utm_source || '',
          utm_medium: utm?.utm_medium || '',
          utm_campaign: utm?.utm_campaign || '',
          utm_content: utm?.utm_content || '',
          utm_term: utm?.utm_term || '',
          fbclid: utm?.fbclid || '',
          sourceUrl,
        }),
      });
    }

    const pixelId = fbPixelId || process.env.META_PIXEL_ID;
    const capiToken = process.env.META_CAPI_TOKEN;

    if (pixelId && capiToken) {
      const normalizedPhone = phone.replace(/\D/g, '').replace(/^0/, '84');
      await fetch(
        `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${capiToken}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            data: [
              {
                event_name: 'Lead',
                event_time: Math.floor(Date.now() / 1000),
                event_id: eventId,
                action_source: 'website',
                event_source_url: sourceUrl,
                user_data: {
                  ph: [sha256(normalizedPhone)],
                  fn: [sha256(name)],
                  client_ip_address: clientIp,
                  client_user_agent: userAgent,
                  fbp: fbp || undefined,
                  fbc: fbc || undefined,
                },
                custom_data: {
                  content_name: productName,
                  content_category: variant,
                  value: totalPrice,
                  currency: 'VND',
                },
              },
            ],
          }),
        }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Lỗi hệ thống' }, { status: 500 });
  }
}
