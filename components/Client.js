'use client';

import React from 'react';

/**
 * TestimonialsCircle (responsive)
 *
 * - Desktop / tablet (sm+): outer avatars arranged around a decorative circle (radial).
 * - Mobile (xs): shows a centered avatar and, underneath, a horizontal row of at least 3 avatars.
 *   If there are fewer than 3 outer avatars the list is padded by repeating the center avatar.
 *
 * Usage:
 * <TestimonialsCircle
 *   title="Happy Client Says About Our Company"
 *   subtitle="SOME FEEDBACK"
 *   avatars={[ { src: '/a.jpg' }, { src: '/b.jpg' }, ... ]}
 * />
 *
 * Notes:
 * - This component uses plain <img> tags so it works without next/image configuration.
 * - Keep list deterministic — no random values are used.
 */

export default function TestimonialsCircle({
  title = 'Happy Client Says About Our Company',
  subtitle = 'SOME FEEDBACK',
  avatars = [
    { src: 'https://i.pravatar.cc/160?img=12', alt: 'Client A' },
    { src: 'https://i.pravatar.cc/160?img=32', alt: 'Client B' },
    { src: 'https://i.pravatar.cc/160?img=47', alt: 'Client C' },
    { src: 'https://i.pravatar.cc/160?img=56', alt: 'Client D' },
    { src: 'https://i.pravatar.cc/160?img=8', alt: 'Client E' },
    { src: 'https://i.pravatar.cc/160?img=25', alt: 'Client F' },
  ],
}) {
  // center is first avatar, outer are the rest
  const center = avatars.length > 0 ? avatars[0] : null;
  const outer = avatars.length > 1 ? avatars.slice(1) : [];
  const count = outer.length;

  // radius as percentage of wrapper (0..50). 42 looks visually balanced.
  const radiusPercent = 42;

  // produce percent string with consistent rounding to avoid tiny float serialization diffs
  const pct = (value) => `${Number(value).toFixed(4)}%`;

  // Build mobile avatar list: ensure at least 3 images are shown on mobile.
  const mobileList = (() => {
    if (outer.length >= 3) return outer.slice(0, 3);
    const arr = [...outer];
    if (center) arr.push(center);
    // pad by repeating the last entry until length == 3
    while (arr.length < 3) {
      arr.push(arr[arr.length - 1] || { src: center?.src || avatars[0]?.src, alt: center?.alt || 'Client' });
    }
    return arr;
  })();

  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-sky-500 tracking-wider">{subtitle}</span>
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900">
            {title}
          </h2>
        </div>

        <div className="relative flex justify-center items-center">
          {/* Decorative large circle (visual only) */}
          <div
            className="absolute rounded-full border border-slate-100"
            style={{
              width: '70vw',
              height: '70vw',
              maxWidth: '820px',
              maxHeight: '820px',
            }}
            aria-hidden="true"
          />

          {/* Decorative dots */}
          <div
            className="absolute rounded-full bg-orange-400"
            style={{ width: '48px', height: '48px', left: '6%', top: '25%' }}
            aria-hidden="true"
          />
          <div
            className="absolute rounded-full bg-emerald-500"
            style={{ width: '28px', height: '28px', left: '11%', top: '18%' }}
            aria-hidden="true"
          />
          <div
            className="absolute rounded-full bg-yellow-400"
            style={{ width: '14px', height: '14px', left: '14%', top: '15%' }}
            aria-hidden="true"
          />

          <div
            className="absolute rounded-full bg-orange-400"
            style={{ width: '48px', height: '48px', right: '6%', top: '25%' }}
            aria-hidden="true"
          />
          <div
            className="absolute rounded-full bg-emerald-500"
            style={{ width: '28px', height: '28px', right: '11%', top: '18%' }}
            aria-hidden="true"
          />
          <div
            className="absolute rounded-full bg-yellow-400"
            style={{ width: '14px', height: '14px', right: '14%', top: '15%' }}
            aria-hidden="true"
          />

          {/* Avatar wrapper sized to the circle (percent-based) */}
          <div
            className="relative"
            style={{
              width: '70vw',
              height: '70vw',
              maxWidth: '820px',
              maxHeight: '820px',
            }}
          >
            {/* Outer avatars - evenly positioned around the circle on sm+.
                Keep hidden on xs via tailwind so we can render a mobile-friendly row below. */}
            {count > 0 &&
              outer.map((a, i) => {
                const angle = (360 / Math.max(1, count)) * i; // deterministic angle (avoid div-by-zero)
                const rad = (angle * Math.PI) / 180;
                const x = 50 + radiusPercent * Math.cos(rad); // percent
                const y = 50 + radiusPercent * Math.sin(rad); // percent

                const size = a.size || 72;
                const sizePx = `${size}px`;

                return (
                  <div
                    key={i}
                    // hidden on extra-small screens, shown on sm+
                    className="hidden sm:block absolute"
                    style={{
                      left: pct(x),
                      top: pct(y),
                      transform: 'translate(-50%, -50%)',
                      width: sizePx,
                      height: sizePx,
                      borderRadius: '9999px',
                    }}
                  >
                    <div
                      className="w-full h-full rounded-full overflow-hidden ring-4 ring-white shadow-md"
                      style={{ backgroundColor: '#fff' }}
                    >
                      <img
                        src={a.src}
                        alt={a.alt || `Client ${i + 2}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                );
              })}

            {/* Center avatar (always visible and responsive) */}
            {center && (
              <div
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                // responsive sizing with tailwind classes inside
                style={{ width: '120px', height: '120px' }}
              >
                <div className="w-full h-full rounded-full overflow-hidden ring-8 ring-white shadow-xl">
                  <img
                    src={center.src}
                    alt={center.alt || 'Center client'}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE: show at least three avatars in a centered row (xs only) */}
        <div className="sm:hidden mt-6 flex items-center justify-center gap-4">
          {mobileList.map((a, idx) => (
            <div
              key={idx}
              className="flex-none w-14 h-14 rounded-full overflow-hidden ring-2 ring-white shadow-sm"
              aria-hidden={false}
            >
              <img src={a.src} alt={a.alt || `Client ${idx + 1}`} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}