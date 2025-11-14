'use client';

import React from 'react';
import Image from 'next/image';

/**
 * HeroSplit
 *
 * Responsive two-column hero / intro section:
 * - Left: large headline with one highlighted word/phrase, small blue accent bar and paragraph copy
 * - Right: illustrative image aligned to the right on desktop and stacked below content on mobile
 *
 * Props:
 * - eyebrow?: string (small accent above the heading, optional)
 * - title: string (full heading)
 * - highlight?: string (word/phrase inside the title to color blue)
 * - subtitle?: string (paragraph copy)
 * - imageSrc: string (path to image in public/ or remote url)
 * - imageAlt?: string
 *
 * Example usage:
 * <HeroSplit
 *   eyebrow="Our values"
 *   title="Connecting Tomorrow's"
 *   highlight="Tech Today."
 *   subtitle="Step into the future with our dynamic IT startup! We’re passionate about crafting ingenious solutions..."
 *   imageSrc="/images/office-top.jpg"
 *   imageAlt="Top view of team working at laptops"
 * />
 */

export default function HeroSplit({
  eyebrow = '',
  title = "Connecting Tomorrow's",
  highlight = 'Tech Today.',
  subtitle = `Step into the future with our dynamic IT startup! We’re passionate about crafting ingenious solutions,
providing top-notch support, and propelling your business to new heights. Let’s thrive together in the digital world!`,
  imageSrc = '/images/gallery/10.jpg',
  imageAlt = 'Office top view',
}) {
  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left column: copy */}
          <div className="md:col-span-7 order-1 md:order-1">
            {/* eyebrow / small accent (optional) */}
            {eyebrow ? (
              <div className="mb-6">
                <span className="inline-block w-14 h-1 bg-sky-500 rounded" />
                <p className="mt-3 text-sm text-slate-500 uppercase tracking-wide font-semibold">{eyebrow}</p>
              </div>
            ) : (
              <div className="mb-6">
                <span className="inline-block w-14 h-1 bg-sky-500 rounded" />
              </div>
            )}

            {/* headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
              <span className="block">{title}</span>
              <span className="block text-sky-500">{highlight}</span>
            </h1>

            {/* subtitle / paragraph */}
            {subtitle && (
              <p className="mt-8 text-slate-600 max-w-2xl text-base sm:text-lg leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {/* Right column: image */}
          <div className="md:col-span-5 order-2 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-full max-w-md md:max-w-none md:w-[420px] lg:w-[520px]">
              {/* next/image 'fill' can be used but here we use fixed width to avoid layout shift */}
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={520}
                height={360}
                className="rounded-sm object-cover shadow-md"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 520px"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}