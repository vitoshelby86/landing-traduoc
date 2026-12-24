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
      mode,
      variant,
      sku,
      address,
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

    const isOrder = mode === 'order';
    if (isOrder && (!sku || !String(address ?? '').trim())) {
      return NextResponse.json({ error: 'Thiếu mã quy cách hoặc địa chỉ nhận hàng' }, { status: 400 });
    }

    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '';
    const userAgent = req.headers.get('user-agent') || '';

    // Đơn/lead phải ghi được vào Google Sheet trước khi báo thành công. Thiếu cấu hình hoặc Sheet lỗi thì trả lỗi thật.
    const sheetUrl = process.env.SHEET_WEBHOOK_URL;
    if (!sheetUrl) {
      console.error('[api/order] THIẾU biến SHEET_WEBHOOK_URL: không ghi được đơn vào Google Sheet.');
      return NextResponse.json({ error: 'Hệ thống nhận đơn đang gián đoạn', code: 'sheet_not_configured' }, { status: 503 });
    }

    let sheetRes: Response;
    try {
      sheetRes = await fetch(sheetUrl, {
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
          utm_source: utm?.utm_source || '',
          utm_medium: utm?.utm_medium || '',
          utm_campaign: utm?.utm_campaign || '',
          utm_content: utm?.utm_content || '',
          utm_term: utm?.utm_term || '',
          fbclid: utm?.fbclid || '',
          sourceUrl,
          address: isOrder ? String(address).trim() : '',
          sku: isOrder ? String(sku) : '',
          note: note || '',
        }),
      });
    } catch (err) {
      console.error('[api/order] Lỗi mạng khi gửi Google Sheet:', err);
      return NextResponse.json({ error: 'Chưa ghi được đơn vào hệ thống', code: 'sheet_network' }, { status: 502 });
    }
    if (!sheetRes.ok) {
      console.error(`[api/order] Google Sheet trả HTTP ${sheetRes.status}: đơn chưa được ghi.`);
      return NextResponse.json({ error: 'Chưa ghi được đơn vào hệ thống', code: 'sheet_http' }, { status: 502 });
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
      ).catch((err) => console.error('[api/order] Meta CAPI lỗi (đơn đã ghi vào Sheet):', err));
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Lỗi hệ thống' }, { status: 500 });
  }
}
