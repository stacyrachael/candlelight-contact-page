module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:fs/promises [external] (node:fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:fs/promises", () => require("node:fs/promises"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[externals]/node:url [external] (node:url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:url", () => require("node:url"));

module.exports = mod;
}),
"[project]/db/database.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllContacts",
    ()=>getAllContacts,
    "getDb",
    ()=>getDb,
    "getStats",
    ()=>getStats,
    "saveContact",
    ()=>saveContact
]);
// db/database.js — flat-file JSON store via lowdb
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lowdb$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/lowdb/lib/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lowdb$2f$lib$2f$core$2f$Low$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lowdb/lib/core/Low.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lowdb$2f$lib$2f$node$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/lowdb/lib/node.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lowdb$2f$lib$2f$adapters$2f$node$2f$JSONFile$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lowdb/lib/adapters/node/JSONFile.js [app-route] (ecmascript)");
;
;
;
const DB_PATH = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["join"])(process.cwd(), 'db', 'contacts.json');
const defaultData = {
    meta: {
        created: new Date().toISOString(),
        version: '1.0.0'
    },
    contacts: []
};
let _db = null;
async function getDb() {
    if (_db) return _db;
    const adapter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lowdb$2f$lib$2f$adapters$2f$node$2f$JSONFile$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["JSONFile"](DB_PATH);
    _db = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lowdb$2f$lib$2f$core$2f$Low$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Low"](adapter, defaultData);
    await _db.read();
    _db.data ||= defaultData;
    await _db.write();
    return _db;
}
async function saveContact({ name, email, message }) {
    const db = await getDb();
    const record = {
        id: `CK-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
        status: 'new',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    db.data.contacts.push(record);
    await db.write();
    return record;
}
async function getAllContacts() {
    const db = await getDb();
    return [
        ...db.data.contacts
    ].sort((a, b)=>new Date(b.createdAt) - new Date(a.createdAt));
}
async function getStats() {
    const db = await getDb();
    const all = db.data.contacts;
    const counts = {
        new: 0,
        read: 0,
        replied: 0,
        archived: 0
    };
    all.forEach((c)=>{
        if (counts[c.status] !== undefined) counts[c.status]++;
    });
    return {
        total: all.length,
        ...counts
    };
}
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/dns [external] (dns, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("dns", () => require("dns"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/src/lib/email.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sendContactEmails",
    ()=>sendContactEmails
]);
// src/lib/email.js — Nodemailer service (server-only)
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/nodemailer/lib/nodemailer.js [app-route] (ecmascript)");
;
function getTransporter() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].createTransport({
        host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 465,
        secure: process.env.SMTP_SECURE !== 'false',
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
}
const esc = (s = '')=>String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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
<p class="lbl">Submitted</p><p class="val">${new Date(createdAt).toLocaleString('en-KE', {
        timeZone: 'Africa/Nairobi'
    })} EAT</p>
</div><div class="ft">Automated notification · Reply to respond to ${esc(name)}</div>
</div></body></html>`;
}
function autoReplyHtml({ name }) {
    const s = ("TURBOPACK compile-time value", "http://localhost:3000") ?? '';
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
async function sendContactEmails(record) {
    const t = getTransporter();
    const from = `"Candlelight Kenya" <${process.env.SMTP_USER}>`;
    const to = process.env.CONTACT_RECIPIENT ?? process.env.SMTP_USER;
    const out = {
        internal: false,
        autoReply: false
    };
    try {
        await t.sendMail({
            from,
            to,
            replyTo: record.email,
            subject: `[Contact Form] ${record.name} — ${record.id}`,
            html: internalHtml(record),
            text: `${record.name} <${record.email}>\n\n${record.message}`
        });
        out.internal = true;
    } catch (e) {
        console.error('[Email] internal failed:', e.message);
    }
    try {
        await t.sendMail({
            from,
            to: record.email,
            subject: 'We received your message — Candlelight for Empowerment Kenya',
            html: autoReplyHtml(record)
        });
        out.autoReply = true;
    } catch (e) {
        console.error('[Email] auto-reply failed:', e.message);
    }
    return out;
}
}),
"[project]/src/app/api/contact/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
// src/app/api/contact/route.js — Next.js Route Handler
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$db$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/db/database.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/email.js [app-route] (ecmascript)");
;
;
;
function validate({ name, email, message }) {
    const errors = [];
    if (!name?.trim()) errors.push({
        field: 'name',
        message: 'Name is required.'
    });
    else if (name.trim().length > 120) errors.push({
        field: 'name',
        message: 'Name must be under 120 characters.'
    });
    if (!email?.trim()) errors.push({
        field: 'email',
        message: 'Email is required.'
    });
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.push({
        field: 'email',
        message: 'Enter a valid email address.'
    });
    if (!message?.trim()) errors.push({
        field: 'message',
        message: 'Message is required.'
    });
    else if (message.trim().length < 10) errors.push({
        field: 'message',
        message: 'Message must be at least 10 characters.'
    });
    else if (message.trim().length > 4000) errors.push({
        field: 'message',
        message: 'Message must be under 4000 characters.'
    });
    return errors;
}
async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'Invalid request body.'
        }, {
            status: 400
        });
    }
    const errors = validate(body);
    if (errors.length) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        success: false,
        message: 'Please fix the errors below.',
        errors
    }, {
        status: 422
    });
    try {
        const record = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$db$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveContact"])(body);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendContactEmails"])(record).catch((e)=>console.error('[API] email error:', e.message));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: `Thank you, ${body.name.trim()}! We'll be in touch within 2 business days.`,
            id: record.id
        }, {
            status: 201
        });
    } catch (e) {
        console.error('[POST /api/contact]', e);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: 'Server error. Please try again.'
        }, {
            status: 500
        });
    }
}
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        if (searchParams.get('stats') === '1') {
            const stats = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$db$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStats"])();
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                stats
            });
        }
        const contacts = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$db$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAllContacts"])();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            count: contacts.length,
            contacts
        });
    } catch (e) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: e.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__11z051b._.js.map