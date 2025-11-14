'use client';

import React from 'react';

/**
 * FAQSection
 *
 * Props:
 * - heroBg: string (URL/path for hero background)
 * - label: string (small uppercase label above heading)
 * - heading: string (main heading)
 * - imageSrc: string (illustration/photo on the right)
 * - imageAlt: string
 *
 * TailwindCSS is required for styling.
 *
 * Usage:
 * <FAQSection
 *   heroBg="/images/hero-bg.jpg"
 *   label="Asked Question"
 *   heading="Have Any Question. Look Here Now"
 *   imageSrc="/images/faq-illustration.jpg"
 *   imageAlt="FAQ illustration"
 * />
 */

export default function FAQSection({
  heroBg = '/images/hero-bg.jpg',
  label = 'ASKED QUESTION',
  heading = 'Have Any Question. Look Here Now',
  imageSrc = '/faq-illustration.jpg',
  imageAlt = 'FAQ illustration',
}) {
  return (
    <section className="w-full">
      {/* Hero banner */}
      <div
        className="relative w-full h-48 md:h-64 lg:h-72 overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-wide">
            FAQ
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-medium text-sky-500 tracking-wider">
              {label}
            </span>
            <h3 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800">
              {heading}
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Text column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl">
                We’ve compiled answers to the most common questions about our services,
                training and support. If you don’t find what you’re looking for, contact
                our team and we’ll be happy to help.
              </p>

              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-semibold shadow-md hover:opacity-95 transition"
                >
                  Contact Support
                </a>
              </div>
            </div>

            {/* Illustration column: hidden on small screens, visible on lg+ */}
            <div className="hidden lg:flex lg:col-span-5 lg:justify-center lg:items-start">
              <div className="w-full max-w-md">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="w-full h-auto object-cover rounded-md shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}