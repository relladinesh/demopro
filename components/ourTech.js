'use client';

import React from 'react';

/**
 * TechnologiesSection
 *
 * Props:
 * - title: string
 * - items: string[] (list items shown under title)
 * - illustration: string (site-relative path or absolute URL, e.g. '/images/tech-wheel.png' or 'https://.../tech-wheel.png')
 * - ctaText: string
 * - ctaHref: string
 * - imageOnRight: boolean (true = illustration on right, false = illustration on left)
 *
 * Note:
 * - This simplified version DOES NOT prepend any CDN base or normalize the path.
 *   The component uses the illustration prop exactly as provided.
 * - If you want optimization with next/image, replace the <img /> with <Image /> and
 *   add remote patterns in next.config.js for any external domains.
 */

export default function TechnologiesSection({
  title = 'Our Technologies',
  items = [
    'Flutter full stack',
    'Java full stack',
    'Python full stack',
    'Power BI full stack',
    'UI/UX Designer',
  ],
  // default to a sensible site-relative path (place the file in public/images/)
  illustration = '/tech-wheel.png',
  ctaText = 'Explore More',
  ctaHref = '/services.png',
  imageOnRight = true,
}) {
  const imgSrc = illustration; // use the prop value directly

  return (
    <section className="flex justify-center items-center px-6 py-12 bg-sky-50">
      <div className="w-full max-w-7xl">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
            imageOnRight ? '' : 'lg:grid-flow-col-dense'
          }`}
        >
          {/* Text column: centered on mobile (items-center + text-center), left-aligned on lg+ */}
          <div
            className={`lg:col-span-4 ${imageOnRight ? '' : 'lg:col-start-8'} flex flex-col items-center text-center lg:items-start lg:text-left`}
          >
            <h3 className="text-xl font-semibold text-slate-700 mb-6">{title}</h3>

            <ul className="list-disc list-inside space-y-3 text-slate-600 mb-8">
              {items.map((it, idx) => (
                <li key={idx} className="text-sm">
                  {it}
                </li>
              ))}
            </ul>

            <a
              href={ctaHref}
              className="inline-block px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-400 shadow-lg hover:scale-[1.02] transform-gpu transition"
              aria-label={ctaText}
            >
              {ctaText}
            </a>
          </div>

          {/* Illustration column */}
          <div className="lg:col-span-8">
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-xl">
                <img
                  src={imgSrc}
                  alt="Technologies illustration"
                  className="w-full h-auto object-contain rounded-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}