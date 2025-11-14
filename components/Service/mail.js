'use client';

import React, { useState } from 'react';

/**
 * SubscribeBanner
 *
 * Responsive subscribe CTA with decorative circle placed underneath the blue card.
 * - The decorative circle is positioned with negative bottom offsets so it sits under the card.
 * - The card content is given a higher z-index so it renders above the circle.
 * - Circle sizes and offsets are responsive (sm/md breakpoints).
 *
 * Place this file at components/SubscribeBanner.js and import where needed.
 */

export default function SubscribeBanner() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // null | 'ok' | 'err' | 'sending'

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);

    // basic email validation
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('err');
      return;
    }

    try {
      setStatus('sending');
      // TODO: replace the following simulated call with your real API request
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus('ok');
      setEmail('');
      setTimeout(() => setStatus(null), 3000);
    } catch (err) {
      setStatus('err');
    }
  };

  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div
            aria-hidden="true"
            className="absolute  -right-1 top-5  rounded-full bg-yellow-200 w-16 h-16  z-0 pointer-events-none lg:left-40 lg:top-2 lg:w-36 lg:h-36"
          />
        {/* parent is relative + overflow-visible so the circle can sit outside/below the card */}
        <div className="relative bg-sky-100 rounded-2xl py-10 px-6 sm:py-14 sm:px-10 overflow-visible">
          {/* Decorative yellow circle placed UNDER the blue card using negative bottom offset.
              z-0 keeps it behind content; pointer-events-none ensures it doesn't intercept clicks. */}
          

          {/* content wrapper has higher z so it sits above the circle */}
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 text-center">
              Subscribe for latest updates
            </h2>

            <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row items-stretch justify-center">
              <div className="w-full max-w-3xl mx-auto sm:mx-0 flex flex-col sm:flex-row items-stretch bg-white shadow-sm rounded-md overflow-hidden gap-2">
                {/* accessible label */}
                
                <label htmlFor="subscribe-email" className="sr-only">Email address</label>

                <input
                  id="subscribe-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="flex-1 px-4 py-3 text-slate-700 placeholder-slate-400 outline-none border-0 mb-1 "
                  aria-label="Email address"
                  required
                />
               

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-slate-900 text-white px-6 py-3 font-semibold text-sm sm:text-base "
                  aria-disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Submitting...' : 'SUBSCRIBE'}
                </button>
              </div>
            </form>

            {/* Status messages (aria-live) */}
            <div className="mt-4 text-center" aria-live="polite">
              {status === 'ok' && <p className="text-green-600">Thanks — you are subscribed.</p>}
              {status === 'err' && <p className="text-red-600">Please enter a valid email address or try again.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}