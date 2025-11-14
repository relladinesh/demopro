'use client';

import React from 'react';

/**
 * AboutUsSection
 *
 * A responsive About / Intro section matching the provided layout:
 * - Large left-aligned headline on desktop, centered on small screens.
 * - Intro paragraph copy with comfortable line-height.
 * - Right-side image card with a pale-blue block beneath (visible on md+).
 *
 * Props:
 * - title: string
 * - text: string (can contain simple paragraphs separated by \n\n)
 * - imageSrc: string (site-relative or absolute)
 * - imageAlt: string
 *
 * Tailwind CSS is required in the project.
 *
 * Example:
 * <AboutUsSection
 *   title="Let's grow together"
 *   text="Welcome to SR Consulting IT Services Pvt Ltd, a leading IT services company..."
 *   imageSrc="/images/about-hero.jpg"
 * />
 */
export default function AboutUsSection({
  title = "Let's grow together",
  text = `Welcome to SR Consulting IT Services Pvt Ltd, a leading IT services company dedicated to providing innovative and comprehensive solutions to businesses across the globe. Since our establishment, we have been committed to empowering our clients with cutting-edge technologies, exceptional services, and unparalleled support.`,
  imageSrc = '/images/about-hero.jpg',
  imageAlt = 'Teamwork and business partnership',
}) {
  // split paragraphs by blank line
  const paragraphs = text.split(/\n\s*\n/).filter(Boolean);

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left column: headline + copy */}
          <div className="md:col-span-6 lg:col-span-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-slate-900 mb-8 text-left md:text-left">
              {title}
            </h1>

            <div className="text-slate-600 text-lg leading-relaxed space-y-6 md:max-w-xl">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-base sm:text-lg">
                  {p}
                </p>
              ))}

              <div className="mt-6">
                <a
                  href="/contact"
                  className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white font-semibold shadow-md"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>

          {/* Right column: image + blue block (hidden on small screens) */}
          <div className="md:col-span-6 lg:col-span-6 hidden md:block">
            <div className="relative">
              {/* Image card */}
              <div className="relative z-20 mx-auto w-full max-w-lg shadow-lg">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="w-full h-auto object-cover block"
                  loading="lazy"
                />
              </div>

              {/* Pale-blue block beneath / right to mimic the design accent */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-[-40px] h-24 bg-sky-100 z-10"
                style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}