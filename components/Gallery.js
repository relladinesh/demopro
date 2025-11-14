'use client';

import { useState } from 'react';

/*
  Tailwind-based Gallery / About section that matches the screenshots you provided.

  Layout (desktop):
  - 2-column grid: left column (small image + stat card), right column (large image + text + bullets + CTA)
  - Responsive: stacks to single column on small screens.
  - Click large image to open a simple lightbox modal.

  Usage:
  - Put your images into public/ (e.g. /ai.jpg and /support.jpg) or pass image URLs via the `images` prop.
  - Import and use <Gallery /> in your page.
*/

export default function Gallery({ images = [] }) {
  // images[0] -> left small image (fallback /ai.jpg)
  // images[1] -> right big image (fallback /support.jpg)
  const leftImg = images[0] || '/ai.jpg';
  const rightImg = images[1] || '/support.jpg';

  const [lightboxSrc, setLightboxSrc] = useState(null);

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            {/* Small image */}
            <div className="rounded-lg overflow-hidden shadow-sm">
              <img src={leftImg} alt="Feature" className="w-full object-cover h-48 sm:h-56" />
            </div>
            <div className="bg-sky-100 rounded-2xl p-6 shadow">
              <div className="text-5xl font-extrabold text-sky-500 leading-none">63+</div>
              <div className="mt-3 text-lg font-semibold text-slate-900">
                Trusted by 1500+ learners and 63+ companies
              </div>
            </div>

            {/* Stat card */}
            <div className="bg-sky-100 rounded-2xl p-6 shadow">
              <div className="text-5xl font-extrabold text-sky-500 leading-none">63+</div>
              <div className="mt-3 text-lg font-semibold text-slate-900">
                Trusted by 1500+ learners and 63+ companies
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-8 space-y-6">
            {/* Big image (click opens lightbox) */}
           

            {/* Heading + intro */}
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight">
                Your Digital Dream, Our IT Expertise
              </h2>
               <div className="rounded-xl overflow-hidden shadow-lg">
              <button
                type="button"
                onClick={() => setLightboxSrc(rightImg)}
                className="w-full block text-left"
                aria-label="Open image"
              >
                <div className="mt-3 flex items-center gap-4 text-slate-600">
                <span className="text-lg">👨‍🏫 Trainers</span>
                <span className="text-lg">|</span>
                <span className="text-lg">💼 Job Support</span>
                <span className="text-lg">|</span>
                <span className="text-lg">📊 Real-time Projects</span>
              </div>
                <img src={rightImg} alt="Support" className="w-full object-cover h-56 md:h-72 lg:h-80 rounded-xl" />
              </button>
            </div>

              
            </div>

            {/* Paragraph + bullet list / Key sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-slate-600 leading-relaxed">
                <p>
                  At SR Consulting & IT Services Pvt Ltd, we strive to be more than just an IT services company; we aim to be a reliable partner
                  that empowers businesses to thrive in the digital age. Join us on this exciting journey of growth and success. Contact us today
                  to explore how we can help transform your business.
                </p>
              </div>

              <div className="text-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-slate-800">Key Sections:</h3>

                <h4 className="font-semibold text-slate-800">Custom Software Development</h4>
                <ul className="list-disc list-inside mt-2 mb-4 text-slate-600 space-y-2">
                  <li>Web, mobile, and cloud-based applications</li>
                  <li>Agile delivery and post-launch support</li>
                  <li>Scalable, secure, and high-performing solutions</li>
                </ul>

                <h4 className="font-semibold text-slate-800">Explore Our Training Programs</h4>
                <ul className="list-disc list-inside mt-2 text-slate-600 space-y-2">
                  <li>Job-ready courses with live projects</li>
                  <li>Trainers & industry mentors</li>
                  <li>Placement support available</li>
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div>
              <a
                href="/about"
                className="inline-block px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-lg hover:opacity-95 transition"
              >
                More About Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxSrc(null)}
        >
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative max-w-4xl w-full z-10">
            <button
              aria-label="Close"
              className="absolute right-[-12px] top-[-12px] bg-white rounded-full p-2 shadow"
              onClick={() => setLightboxSrc(null)}
            >
              ×
            </button>
            <img src={lightboxSrc} alt="Enlarged" className="w-full h-auto rounded-lg shadow-lg" />
          </div>
        </div>
      )}
    </>
  );
}