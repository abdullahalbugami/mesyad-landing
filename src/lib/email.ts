import 'server-only';

import { Resend } from 'resend';
import { serverEnv } from './env';

/*
 * Enquiry notifications.
 *
 * The recipient reads these on a phone, between other things, and the only
 * thing they actually want to do is call the lead back. So the phone number is
 * the largest element in the mail and both call and WhatsApp are one tap — the
 * rest is context underneath.
 */

export type Enquiry = {
  name: string;
  phone: string;
  message: string;
  locale: 'ar' | 'en';
};

const BRAND = { gold: '#b49143', ivory: '#fbf5eb', night: '#221a0e', ink: '#2b2317' };

/** Riyadh time — the recipient's clock, not the server's. */
function riyadhTimestamp(): string {
  return new Intl.DateTimeFormat('ar-SA', {
    timeZone: 'Asia/Riyadh',
    dateStyle: 'full',
    timeStyle: 'short',
    numberingSystem: 'latn',
  }).format(new Date());
}

/** Digits only, so tel: and wa.me both accept whatever the visitor typed. */
function dialable(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  // 05XXXXXXXX is how Saudi mobiles are written locally; WhatsApp needs 9665…
  if (digits.startsWith('0')) return `966${digits.slice(1)}`;
  if (digits.startsWith('966')) return digits;
  return digits;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHtml(enquiry: Enquiry): string {
  const intl = dialable(enquiry.phone);
  const name = escapeHtml(enquiry.name);
  const phone = escapeHtml(enquiry.phone);
  const message = escapeHtml(enquiry.message) || '—';
  const source = enquiry.locale === 'ar' ? 'الصفحة العربية' : 'الصفحة الإنجليزية';

  return `<!doctype html>
<html lang="ar" dir="rtl">
<body style="margin:0;padding:24px;background:${BRAND.ivory};font-family:-apple-system,'Segoe UI',Tahoma,Arial,sans-serif;color:${BRAND.ink}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#fff;border-radius:18px;overflow:hidden;border:1px solid #e8dcc6">
    <tr>
      <td style="background:${BRAND.night};padding:20px 24px">
        <div style="color:${BRAND.gold};font-size:17px;font-weight:700">مسياد العقارية</div>
        <div style="color:${BRAND.ivory};opacity:.65;font-size:12px;margin-top:4px">طلب جديد من نموذج الموقع</div>
      </td>
    </tr>

    <tr>
      <td style="padding:24px">
        <div style="font-size:12px;color:#6f6049">الاسم</div>
        <div style="font-size:20px;font-weight:700;margin-top:2px">${name}</div>

        <div style="font-size:12px;color:#6f6049;margin-top:20px">رقم الجوال</div>
        <div dir="ltr" style="font-size:26px;font-weight:700;letter-spacing:.5px;margin-top:2px;text-align:right">
          <a href="tel:+${intl}" style="color:${BRAND.ink};text-decoration:none">${phone}</a>
        </div>

        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:16px">
          <tr>
            <td style="padding-left:8px">
              <a href="https://wa.me/${intl}" style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:11px 20px;border-radius:999px;font-size:14px;font-weight:700">واتساب</a>
            </td>
            <td>
              <a href="tel:+${intl}" style="display:inline-block;background:${BRAND.gold};color:${BRAND.ivory};text-decoration:none;padding:11px 20px;border-radius:999px;font-size:14px;font-weight:700">اتصال</a>
            </td>
          </tr>
        </table>

        <div style="font-size:12px;color:#6f6049;margin-top:24px">كيف نخدمك</div>
        <div style="font-size:15px;line-height:1.9;margin-top:4px;white-space:pre-wrap">${message}</div>
      </td>
    </tr>

    <tr>
      <td style="border-top:1px solid #e8dcc6;padding:14px 24px;font-size:12px;color:#6f6049">
        ${source} · ${riyadhTimestamp()}
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderText(enquiry: Enquiry): string {
  const intl = dialable(enquiry.phone);
  return [
    'طلب جديد من نموذج الموقع — مسياد العقارية',
    '',
    `الاسم: ${enquiry.name}`,
    `الجوال: ${enquiry.phone}`,
    `واتساب: https://wa.me/${intl}`,
    '',
    `كيف نخدمك: ${enquiry.message || '—'}`,
    '',
    `المصدر: ${enquiry.locale === 'ar' ? 'الصفحة العربية' : 'الصفحة الإنجليزية'}`,
    riyadhTimestamp(),
  ].join('\n');
}

/**
 * Sends the notification. Throws on a missing variable or a rejected send, so
 * the route answers with an error and the visitor is shown the WhatsApp
 * fallback rather than a false success.
 */
export async function sendEnquiryEmail(enquiry: Enquiry): Promise<void> {
  const { error } = await new Resend(serverEnv.resendApiKey).emails.send({
    from: serverEnv.contactFrom,
    to: serverEnv.contactTo,
    subject: `طلب جديد من الموقع — ${enquiry.name}`,
    html: renderHtml(enquiry),
    text: renderText(enquiry),
  });

  if (error) throw new Error(`${error.name}: ${error.message}`);
}
