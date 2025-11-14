'use client';

import React from 'react';

/**
 * OurVis (About / Mission hero)
 *
 * Props:
 * - title: string
 * - text: string (use "\n\n" to separate paragraphs)
 * - image: string (background image path or absolute URL)
 * - ctaText: string (optional)
 * - ctaHref: string (optional)
 *
 * Notes:
 * - Keeps the background image via inline style to match your current approach.
 * - Adds a consistent dark overlay for readable white text.
 * - Splits text into paragraphs when "\n\n" is used.
 * - Responsive typography and spacing with Tailwind utilities.
 */

export default function OurVis({
  title = "Our Mission",
  text = `At SR Consulting, our mission is to become a trusted partner for businesses seeking transformational IT solutions. We aim to deliver top-notch services, leveraging our expertise in various domains, to help our clients achieve their business goals. Our mission Driven by our passion for excellence, we continuously expand our expertise across diverse domains, keeping pace with emerging technologies and industry trends. Our team of skilled professionals, driven by a commitment to continuous learning, stands ready to tackle the most complex challenges head-on, unlocking new possibilities for our clients’ growth and prosperity.`,
  image = '/bus.jpg',
  ctaText,
  ctaHref = '/contact',
}) {
  const paragraphs = String(text).split(/\n\s*\n/).filter(Boolean);

  return (
    <section
      aria-labelledby="our-mission-heading"
      className="relative bg-cover bg-center"
      style={{
        backgroundImage: `url(${image})`,
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* overlay for consistent contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-28 lg:py-36">
        <div className="mx-auto max-w-4xl text-center text-white">
          <h2
            id="our-mission-heading"
            className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl  mb-6"
          >
            {title}
          </h2>

          <div className="space-y-6 text-sm sm:text-base md:text-lg leading-relaxed text-slate-100/95">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {ctaText ? (
            <div className="mt-8">
              <a
                href={ctaHref}
                className="inline-block px-6 py-3 rounded-full bg-white text-slate-900 font-semibold shadow-md hover:opacity-95 transition"
              >
                {ctaText}
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}