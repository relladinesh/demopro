'use client';

import React from 'react';

/**
 * ServicesHero (responsive)
 *
 * Improvements:
 * - Fully responsive: stacks on small screens, switches to two-column on md,
 *   and uses lg:justify-between on large screens so left and right are spaced.
 * - Decorative image (decorativeImageSrc) is positioned responsively with
 *   different sizes/offsets for md/lg breakpoints.
 * - Portrait scales at common breakpoints so it never overflows the column.
 *
 * Props:
 * - eyebrow, title, imageSrc, imageAlt, decorativeImageSrc
 *
 * Place your images in public/ (for example: /hero-woman.png, /waveser.png, /smallwave.png)
 */

export default function ServicesHero({
  eyebrow = 'Services',
  title = 'Get Inner & Outer Support Required To Bring Your Dream Business To Success And Changes Your Word Culture',
  imageSrc = '/servbanner.png',
  imageAlt = 'Woman pointing',
  decorativeImageSrc = '/waveser.png',
}) {
  return (
    <section className="relative overflow-hidden">
      {/* Top band with decorative accents */}
      <div className="relative bg-sky-100">
        <div className="h-20 md:h-28 flex items-center justify-center px-6">
          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900">
            {eyebrow}
          </h3>
        </div>

        {/* top-left yellow circle */}
        <div
          aria-hidden="true"
          className="absolute left-4 md:left-12 top-10 md:top-16 rounded-full bg-yellow-200"
          style={{ width: 72, height: 72 }}
        />

        {/* top-right small decorative image (chevrons / smallwave) */}
        <div className="absolute right-4 md:right-8 top-15 md:top-22" aria-hidden="true">
          <img src="/smallwave.png" alt="" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
        </div>
      </div>

      {/* Main content container */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
          {/* flex: column on small, row on md; justify-between only at lg */}
          <div className="flex flex-col md:flex-row items-start md:items-start lg:items-center lg:justify-between gap-8 w-full">
            {/* Left: headline / copy */}
            <div className="w-full md:w-7/12 lg:w-1/2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
                {title}
              </h1>

              {/* optional subcopy */}
              <p className="mt-6 text-slate-600 max-w-2xl">
                {/* Add subtext here if needed */}
              </p>
            </div>

            {/* Right: portrait and decorative image.
                This column is relative so the decorative image can be absolutely positioned
                relative to it (matching the previous svg placement). */}
            <div className="w-full md:w-5/12 lg:w-5/12 relative flex justify-center md:justify-end items-center">
              {/* portrait card - responsive widths */}
              <div className="relative z-10 w-[220px] sm:w-[280px] md:w-[340px] lg:w-[380px]">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="w-full h-auto object-contain block"
                  loading="lazy"
                />
              </div>

              {/* decorative image placed responsively where the SVG used to be */}
              {decorativeImageSrc && (
                <img
                  src={decorativeImageSrc}
                  alt=""
                  aria-hidden="true"
                  className="
                    
                    absolute
                    right-4 md:right-9 lg:-right-19
                    -bottom-[40px] lg:-bottom-[60px]
                    
                    pointer-events-none
                    w-30 md:w-40 lg:w-56
                    object-contain
                    h-full
                    hidden
                    
                    lg:block
                  "
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}