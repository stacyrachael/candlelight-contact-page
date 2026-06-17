'use client';
import { useState } from 'react';
import styles from './ContactForm.module.css';

const INITIAL = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [toast,  setToast]  = useState('');

  function validate() {
    const e = {};
    if (!fields.name.trim())               e.name = 'Name is required.';
    else if (fields.name.trim().length > 120) e.name = 'Name must be under 120 characters.';
    if (!fields.email.trim())              e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = 'Enter a valid email address.';
    if (!fields.message.trim())            e.message = 'Message is required.';
    else if (fields.message.trim().length < 10)   e.message = 'Message must be at least 10 characters.';
    else if (fields.message.trim().length > 4000) e.message = 'Message must be under 4000 characters.';
    return e;
  }

  function onChange(e) {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length) { setErrors(clientErrors); return; }
    setStatus('loading'); setErrors({});
    try {
      const res  = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success'); setToast(data.message); setFields(INITIAL);
      } else {
        setStatus('error'); setToast(data.message ?? 'Something went wrong.');
        if (data.errors) {
          const fe = {};
          data.errors.forEach(({ field, message }) => { fe[field] = message; });
          setErrors(fe);
        }
      }
    } catch {
      setStatus('error'); setToast('Network error. Please try again.');
    }
  }

  const isLoading = status === 'loading';

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" type="text" placeholder="e.g. Amina Wanjiku"
          value={fields.name} onChange={onChange} disabled={isLoading}
          className={errors.name ? styles.inputError : fields.name ? styles.inputOk : ''} />
        {errors.name && <p className={styles.fieldError}>{errors.name}</p>}
      </div>
      <div className={styles.row}>
        <label htmlFor="email">Email Address</label>
        <input id="email" name="email" type="email" placeholder="you@example.com"
          value={fields.email} onChange={onChange} disabled={isLoading}
          className={errors.email ? styles.inputError : fields.email ? styles.inputOk : ''} />
        {errors.email && <p className={styles.fieldError}>{errors.email}</p>}
      </div>
      <div className={styles.row}>
        <label htmlFor="message">
          Message <span className={styles.charCount}>{fields.message.length} / 4000</span>
        </label>
        <textarea id="message" name="message"
          placeholder="Tell us how we can help, or how you'd like to get involved…"
          value={fields.message} onChange={onChange} disabled={isLoading}
          className={errors.message ? styles.inputError : fields.message ? styles.inputOk : ''} />
        {errors.message && <p className={styles.fieldError}>{errors.message}</p>}
      </div>
      <button type="submit" className={styles.submitBtn} disabled={isLoading}>
        {isLoading ? <><span className={styles.spinner} /> Sending…</> : <>Send Message →</>}
      </button>
      <p className={styles.privacy}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"/>
        </svg>
        Your information is secure. We never share your data with third parties.
      </p>
      {(status === 'success' || status === 'error') && (
        <div className={`${styles.toast} ${status === 'success' ? styles.toastSuccess : styles.toastError}`} role="alert">
          {status === 'success'
            ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/></svg>
          }
          {toast}
        </div>
      )}
    </form>
  );
}