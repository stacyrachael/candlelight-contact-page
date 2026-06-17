// src/app/api/contact/route.js — Next.js Route Handler
import { NextResponse } from 'next/server';
import { saveContact, getAllContacts, getStats } from '../../../../db/database.js';
import { sendContactEmails } from '../../../lib/email.js';

function validate({ name, email, message }) {
  const errors = [];
  if (!name?.trim())                  errors.push({ field: 'name',    message: 'Name is required.' });
  else if (name.trim().length > 120)  errors.push({ field: 'name',    message: 'Name must be under 120 characters.' });
  if (!email?.trim())                 errors.push({ field: 'email',   message: 'Email is required.' });
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
                                      errors.push({ field: 'email',   message: 'Enter a valid email address.' });
  if (!message?.trim())               errors.push({ field: 'message', message: 'Message is required.' });
  else if (message.trim().length < 10)  errors.push({ field: 'message', message: 'Message must be at least 10 characters.' });
  else if (message.trim().length > 4000) errors.push({ field: 'message', message: 'Message must be under 4000 characters.' });
  return errors;
}

export async function POST(request) {
  let body;
  try { body = await request.json(); }
  catch { return NextResponse.json({ success: false, message: 'Invalid request body.' }, { status: 400 }); }

  const errors = validate(body);
  if (errors.length)
    return NextResponse.json({ success: false, message: 'Please fix the errors below.', errors }, { status: 422 });

  try {
    const record = await saveContact(body);
    sendContactEmails(record).catch(e => console.error('[API] email error:', e.message));
    return NextResponse.json({
      success: true,
      message: `Thank you, ${body.name.trim()}! We'll be in touch within 2 business days.`,
      id: record.id,
    }, { status: 201 });
  } catch (e) {
    console.error('[POST /api/contact]', e);
    return NextResponse.json({ success: false, message: 'Server error. Please try again.' }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    if (searchParams.get('stats') === '1') {
      const stats = await getStats();
      return NextResponse.json({ success: true, stats });
    }
    const contacts = await getAllContacts();
    return NextResponse.json({ success: true, count: contacts.length, contacts });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}