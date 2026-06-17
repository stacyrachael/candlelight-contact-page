// src/lib/email.js — Nodemailer service (server-only)
import nodemailer from 'nodemailer';

function getTransporter() {
  return nodemailer.createTransport({
    host:   process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port:   Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_SECURE !== 'false',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

const esc = (s = '') =>
  String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function internalHtml({ id, name, email, message, createdAt }) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
body{font-family:Inter,Arial,sans-serif;background:#F9FAF7;margin:0}
.w{max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #E5E9E3}
.h{background:#1B4332;padding:32px 36px}.h h1{color:#fff;font-size:22px;margin:0;font-weight:700}
.h p{color:rgba(255,255,255,.6);font-size:13px;margin:6px 0 0}.b{padding:32px 36px}
.lbl{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#6B7280;margin-bottom:4px}
.val{font-size:15px;color:#111827;margin-bottom:20px;background:#F2F4F0;padding:12px 16px;border-radius:8px;word-break:break-word}
.badge{display:inline-block;background:#D8F3DC;color:#1B4332;font-size:11px;font-weight:600;padding:3px 10px;border-radius:20px;margin-bottom:24px}
.ft{background:#F2F4F0;padding:18px 36px;font-size:12px;color:#6B7280;border-top:1px solid #E5E9E3}
</style></head><body><div class="w">
<div class="h"><h1>New Contact Submission</h1><p>Candlelight Kenya</p></div>
<div class="b"><span class="badge">ID: ${esc(id)}</span>
<p class="lbl">Name</p><p class="val">${esc(name)}</p>
<p class="lbl">Email</p><p class="val"><a href="mailto:${esc(email)}" style="color:#2D6A4F">${esc(email)}</a></p>
<p class="lbl">Message</p><p class="val" style="white-space:pre-wrap">${esc(message)}</p>
<p class="lbl">Submitted</p><p class="val">${new Date(createdAt).toLocaleString('en-KE',{timeZone:'Africa/Nairobi'})} EAT</p>
</div><div class="ft">Automated notification · Reply to respond to ${esc(name)}</div>
</div></body></html>`;
}

function autoReplyHtml({ name }) {
  const s = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
body{font-family:Inter,Arial,sans-serif;background:#F9FAF7;margin:0}
.w{max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #E5E9E3}
.h{background:#1B4332;padding:40px 36px;text-align:center}
.h h1{color:#fff;font-size:24px;margin:0;font-weight:700}.h p{color:rgba(255,255,255,.75);font-size:14px;margin:8px 0 0}
.b{padding:36px}.b p{font-size:15px;color:#374151;line-height:1.7;margin-bottom:16px}
.hl{background:#D8F3DC;border-left:3px solid #52B788;padding:16px 20px;border-radius:0 8px 8px 0;margin:24px 0;font-size:14px;color:#1B4332;line-height:1.8}
.btn{display:inline-block;background:#8B2500;color:#fff;padding:13px 28px;border-radius:8px;text-decoration:none;font-weight:700;font-size:14px}
.ft{background:#F2F4F0;padding:18px 36px;text-align:center;font-size:12px;color:#6B7280;border-top:1px solid #E5E9E3}
.ft a{color:#2D6A4F}
</style></head><body><div class="w">
<div class="h"><div style="font-size:40px;margin-bottom:12px">🕯️</div>
<h1>Thank you, ${esc(name)}!</h1><p>We received your message and will be in touch soon.</p></div>
<div class="b"><p>Dear <strong>${esc(name)}</strong>,</p>
<p>Thank you for reaching out to <strong>Candlelight for Empowerment Kenya</strong>. A team member will respond within <strong>2 business days</strong>.</p>
<div class="hl">📍 <strong>Mtwapa, Kilifi County, Kenya</strong><br>📞 <strong>+254 700 000 000</strong><br>🕐 Mon – Fri, 8:00 am – 5:00 pm EAT</div>
<a class="btn" href="${s}/impact">See Our Impact →</a>
<p style="color:#6B7280;font-size:13px;margin-top:24px">With warmth,<br><strong style="color:#1B4332">The Candlelight Kenya Team</strong></p>
</div><div class="ft">© 2026 Candlelight for Empowerment Kenya · <a href="mailto:info@candlelightkenya.org">info@candlelightkenya.org</a></div>
</div></body></html>`;
}

export async function sendContactEmails(record) {
  const t    = getTransporter();
  const from = `"Candlelight Kenya" <${process.env.SMTP_USER}>`;
  const to   = process.env.CONTACT_RECIPIENT ?? process.env.SMTP_USER;
  const out  = { internal: false, autoReply: false };

  try {
    await t.sendMail({ from, to, replyTo: record.email,
      subject: `[Contact Form] ${record.name} — ${record.id}`,
      html: internalHtml(record), text: `${record.name} <${record.email}>\n\n${record.message}` });
    out.internal = true;
  } catch (e) { console.error('[Email] internal failed:', e.message); }

  try {
    await t.sendMail({ from, to: record.email,
      subject: 'We received your message — Candlelight for Empowerment Kenya',
      html: autoReplyHtml(record) });
    out.autoReply = true;
  } catch (e) { console.error('[Email] auto-reply failed:', e.message); }

  return out;
}