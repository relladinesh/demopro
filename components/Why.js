'use client';

import React from 'react';

/**
 * WhyChooseUs
 *
 * Props:
 * - title: string
 * - features: Array<{ key?: string, title: string, description?: string, icon?: ReactNode }>
 *
 * Usage:
 * <WhyChooseUs />
 * or with custom features:
 * <WhyChooseUs
 *   title="Why choose Us?"
 *   features={[
 *     { title: 'Seamless Collaboration', icon: <HandshakeIcon /> },
 *     ...
 *   ]}
/>
 *
 * Notes:
 * - Uses Tailwind CSS utility classes for layout and styling.
 * - Icons are inline SVGs by default so no extra dependency is required.
 * - The component is responsive: 1 column on xs, 2 on sm, 4 on lg.
 */

export default function WhyChooseUs({
  title = 'Why choose Us?',
  features = [
    {
      key: 'collab',
      title: 'Seamless Collaboration',
      description: '',
      icon: (
        // handshake
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-20 h-20">
          <path d="M10 34 L26 18 34 26 22 38 10 34 Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 18 L42 34" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 26 L50 42 56 36" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 46c2-6 12-12 18-8s12 10 20 10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      key: 'client',
      title: 'Client‑Centric Focus',
      description: '',
      icon: (
        // people target
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-20 h-20">
          <circle cx="32" cy="28" r="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 4v6M32 54v6M4 32h6M54 32h6M10 10l4 4M50 50l4 4M10 54l4-4M50 14l4-4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="30" r="3" />
          <circle cx="40" cy="30" r="3" />
        </svg>
      ),
    },
    {
      key: 'trust',
      title: 'Reliability & Trust',
      description: '',
      icon: (
        // handshake + shield
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-20 h-20">
          <path d="M18 36l8-8 8 8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 44l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 14c4 0 8 2 8 6v12c0 10-8 18-18 18s-18-8-18-18V20c0-4 4-6 8-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      key: 'innovation',
      title: 'Innovative Solutions',
      description: '',
      icon: (
        // lightbulb + gear
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-20 h-20">
          <path d="M32 10a12 12 0 0 0-6 22v4h12v-4a12 12 0 0 0-6-22z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 44h12v4a2 2 0 0 1-2 2H28a2 2 0 0 1-2-2v-4z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 18v0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 22l2 2M28 22l-2 2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="30" r="2" />
        </svg>
      ),
    },
  ],
}) {
  return (
    <section className="flex justify-center px-6 py-12 bg-white">
      <div className="w-full max-w-7xl">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">{title}</h2>
        </div>

        <div
          role="list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 items-start"
        >
          {features.map((f, idx) => (
            <div
              role="listitem"
              key={f.key ?? idx}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="text-slate-900 mb-4" aria-hidden>
                {f.icon}
              </div>
              <h3 className="text-base font-semibold text-slate-800">{f.title}</h3>
              {f.description ? (
                <p className="mt-2 text-sm text-slate-500 max-w-xs">{f.description}</p>
              ) : (
                <div className="mt-6" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}