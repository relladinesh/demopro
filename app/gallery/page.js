'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { galleryImages } from '../../config';
import HeroSplit from '../../components/Gallery/connectTom';
import Footer from '@/components/Footer';
/**
 * GallerySection (updated)
 *
 * Change: make the thumbnail area display as a single column on small screens (col-1 for sm),
 * and keep the multi-column layout on md/lg as before.
 *
 * Behavior:
 * - Mobile / small screens: thumbnails stack vertically (one column) beneath the featured image.
 * - md and up: thumbnails display in a multi-column grid (6 cols on md, 9 cols on lg by default).
 * - Featured image and lightbox behavior unchanged.
 *
 * Usage: <GallerySection />
 *
 * Requirements:
 * - Tailwind CSS
 * - galleryImages in ../../config (array of { id, src, alt })
 * - Images available in public/
 */

export default function GallerySection({ images = galleryImages }) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = useCallback(() => {
    setActive((s) => (s - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setActive((s) => (s + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    if (lightboxOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxOpen, prev, next]);

  return (
    <section className="w-full">
      {/* Title band with faint BACKGROUND word */}
      <div className="relative bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-10 lg:py-16">
          <div className="relative overflow-visible">
            {/* big faded background text */}
            <span
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              <span className="text-[72px] sm:text-[110px] md:text-[140px] lg:text-[170px] font-extrabold text-gray-300/60 select-none tracking-widest leading-none">
                GALLERY
              </span>
            </span>

            {/* foreground title centered */}
            <div className="relative z-10 text-center">
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 inline-block bg-white/0 px-2 leading-tight">
                Gorgeous <span className="text-blue-500">Gallery</span>
              </h2>
              <div className="mt-3 flex justify-center">
                <span className="block w-14 h-1 bg-blue-500 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main gallery content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-20">
        {/* Section heading */}
        <div className="mb-6 sm:mb-10">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Our <span className="text-blue-500">Gallery</span>
          </h3>
          <div className="mt-4 w-16 h-1 bg-blue-500" />
        </div>

        {/* Featured image */}
        <div className="mb-6">
          <div className="mx-auto max-w-5xl border border-slate-100 shadow-sm rounded-sm overflow-hidden">
            <button
              onClick={() => setLightboxOpen(true)}
              className="w-full block text-left"
              aria-label="Open image in full screen"
            >
              {/* aspect container keeps consistent ratio and is responsive */}
              <div className="relative w-full aspect-[16/9] sm:aspect-[16/7] md:aspect-[16/8]">
                <Image
                  src={images[active].src}
                  alt={images[active].alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 900px, 1200px"
                  className="object-cover"
                  priority={true}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Thumbnails grid
            - On small screens (sm) we want 1 column (stack vertically).
            - On md and larger, keep a multi-column grid (6 columns at md, 9 at lg).
        */}
        <div className="mx-auto max-w-5xl">
          <div
            className="
              grid
              grid-cols-1          /* 1 column by default (mobile) */
              sm:grid-cols-1       /* explicitly still 1 column at sm */
              md:grid-cols-6       /* 6 columns at md */
              lg:grid-cols-9       /* 9 columns at lg */
              gap-3
            "
          >
            {images.map((img, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={img.id}
                  onClick={() => setActive(idx)}
                  className={`w-full block rounded-sm overflow-hidden transition-shadow duration-150 focus:outline-none ${
                    isActive ? 'ring-2 ring-blue-200' : ''
                  }`}
                  aria-label={`Show image ${idx + 1}`}
                >
                  <div
                    className={`relative bg-slate-100 ${
                      isActive ? 'border-2 border-blue-500' : 'border border-transparent'
                    }`}
                  >
                    <div className="w-full h-40 sm:h-36 md:h-24 lg:h-28 relative">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 160px, 200px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox overlay (responsive) */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white bg-black/40 rounded-full p-2 hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close"
          >
            ✕
          </button>

          <button
            onClick={prev}
            className="absolute left-4 sm:left-6 text-white bg-black/40 rounded-full p-2 hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Previous"
          >
            ‹
          </button>

          <div className="relative w-full max-w-5xl max-h-[90vh] mx-auto">
            <div className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh]">
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                sizes="(min-width:1200px) 1200px, 100vw"
                className="object-contain"
                priority
              />
            </div>
            <p className="text-sm text-white/80 mt-3 text-center">{images[active].alt}</p>
          </div>

          <button
            onClick={next}
            className="absolute right-4 sm:right-6 text-white bg-black/40 rounded-full p-2 hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}

      {/* Optional follow-up section */}
      <HeroSplit />
      <Footer/>
      
    </section>
  );
}