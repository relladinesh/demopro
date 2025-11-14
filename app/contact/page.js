'use client';

import React, { useState } from 'react';

/**
 * Single-file Contact Page
 *
 * - All contact page UI (hero, contact cards, contact form, map) contained in one file.
 * - Mobile-first, responsive, accessible and styled using Tailwind utility classes.
 * - No external icon libraries required (icons are inline SVG).
 *
 * How to use:
 * - Save this file as app/contact/page.js in a Next.js (App Router) project with Tailwind CSS configured.
 * - Adjust the MAP_EMBED_URL, contact details, and email submission endpoint as needed.
 */

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.03224457173!2d78.48410811519737!3d17.41097578795447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9e2d9f3e8ef9%3A0x9bfbf6adf84a3b04!2sUppal%2C%20Hyderabad%2C%20Telangana%20500039!5e0!3m2!1sen!2sin!4v1697011111111';

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState(null); // null | 'sending' | 'ok' | 'err'
  const [errors, setErrors] = useState({});

  function updateField(key) {
    return (e) => {
      setForm((s) => ({ ...s, [key]: e.target.value }));
      setErrors((errs) => ({ ...errs, [key]: undefined }));
    };
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus(null);

    // basic validation
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Valid email required';
    if (!form.message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      setStatus('err');
      return;
    }

    try {
      setStatus('sending');

      // Replace with a real API call to send/store the message
      await new Promise((r) => setTimeout(r, 900));

      setStatus('ok');
      setForm({ firstName: '', lastName: '', email: '', message: '' });
      setErrors({});
      // clear success after a few seconds
      setTimeout(() => setStatus(null), 3000);
    } catch (err) {
      setStatus('err');
    }
  }

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO */}
      <section className="bg-gradient-to-b from-slate-900/80 to-slate-900/50 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <p className="text-sky-400 font-semibold text-sm md:text-base tracking-wide">CONTACT INFORMATION</p>
            <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold">Get In Touch</h1>
            <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
              We’d love to hear from you. Fill out the form below or use the contact details to reach us directly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards (Address / Email / Phone) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Address */}
            <div className="flex flex-col items-center gap-4">
              <div className="bg-sky-500 rounded-full w-20 h-20 flex items-center justify-center text-white shadow">
                {/* pin icon */}
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 21s-7-4.5-7-10a7 7 0 0114 0c0 5.5-7 10-7 10z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Address</h3>
              <p className="text-sm text-slate-500 max-w-xs">
                Sixth Revolution Consulting &amp; IT Services Private Limited<br />
                #4-125/1/34, Mallikarjuna Nagar, Uppal, Hyderabad, Telangana, India — 500039
              </p>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center gap-4">
              <div className="bg-sky-500 rounded-full w-20 h-20 flex items-center justify-center text-white shadow">
                {/* mail icon */}
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 8.5v7A2.5 2.5 0 005.5 18h13a2.5 2.5 0 002.5-2.5v-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3 8.5l9 6 9-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Email</h3>
              <p className="text-sm text-slate-500">info@srcits.com</p>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center gap-4">
              <div className="bg-sky-500 rounded-full w-20 h-20 flex items-center justify-center text-white shadow">
                {/* phone icon */}
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M22 16.9v3a2 2 0 01-2.2 2 19.72 19.72 0 01-8.63-3.18 19.5 19.5 0 01-6-6A19.72 19.72 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.12.9.36 1.78.72 2.6a2 2 0 01-.45 2.11L8.21 9.79a14.74 14.74 0 006 6l1.38-1.38a2 2 0 012.11-.45c.82.36 1.7.6 2.6.72A2 2 0 0122 16.9z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Phone</h3>
              <p className="text-sm text-slate-500">+91 6305363873</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Contact Form */}
          <div>
            <form onSubmit={onSubmit} className="bg-white rounded-lg p-6 sm:p-8 shadow">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Send us a message</h2>

              {status === 'err' && (
                <div className="mb-4 text-sm text-red-600">Please correct the highlighted fields.</div>
              )}
              {status === 'ok' && (
                <div className="mb-4 text-sm text-green-600">Thanks! Your message was sent.</div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="sr-only">First name</span>
                  <input
                    value={form.firstName}
                    onChange={updateField('firstName')}
                    placeholder="First name"
                    className={`w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300 ${
                      errors.firstName ? 'border-red-300' : 'border-slate-200'
                    }`}
                    aria-invalid={!!errors.firstName}
                    required
                  />
                  {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
                </label>

                <label className="block">
                  <span className="sr-only">Last name</span>
                  <input
                    value={form.lastName}
                    onChange={updateField('lastName')}
                    placeholder="Last name"
                    className="w-full rounded-md border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="sr-only">Email</span>
                  <input
                    value={form.email}
                    onChange={updateField('email')}
                    type="email"
                    placeholder="Email address"
                    className={`w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300 ${
                      errors.email ? 'border-red-300' : 'border-slate-200'
                    }`}
                    aria-invalid={!!errors.email}
                    required
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </label>

                <label className="block md:col-span-2">
                  <span className="sr-only">Message</span>
                  <textarea
                    value={form.message}
                    onChange={updateField('message')}
                    rows={6}
                    placeholder="Your message"
                    className={`w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300 ${
                      errors.message ? 'border-red-300' : 'border-slate-200'
                    }`}
                    aria-invalid={!!errors.message}
                    required
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </label>
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-sky-500 text-white font-semibold hover:bg-sky-600 transition"
                  aria-disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending...' : 'Submit Form'}
                </button>
              </div>
            </form>
          </div>

          {/* Map */}
          <div>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="w-full h-64 sm:h-80 md:h-96 lg:h-[520px]">
                <iframe
                  src={MAP_EMBED_URL}
                  width="100%"
                  height="100%"
                  className="border-0 w-full h-full"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Company location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}