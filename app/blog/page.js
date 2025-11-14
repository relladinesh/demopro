'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

/**
 * Blog index (static link)
 *
 * - "Continue Reading" now navigates to a static page at /blogpage using Next.js <Link>.
 * - This file is fully self-contained as you requested (no external PostPreview import).
 * - Ensure you have /public/images/post-thumb.jpg available.
 */

export default function BlogPage() {
  const title = 'Hello world!';
  const excerpt =
    'Welcome to WordPress. This is your first post. Edit or delete it, then start writing!';
  const thumb = '/images/post-thumb.jpg';

  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Blog</h2>

        {/* Post preview (inline) */}
        <article className="max-w-5xl mx-auto px-6 py-12">
          <div className="md:flex md:items-start gap-8">
            <div className="md:flex-1">
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                {title}
              </h1>

              <div className="flex flex-wrap items-center text-sm text-slate-500 mb-6 space-x-3">
                <span className="inline-flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M12 12a5 5 0 100-10 5 5 0 000 10z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Sixth Revolution Consulting &amp; IT Services Pvt Ltd
                </span>

                <span className="text-slate-300">•</span>

                <span className="inline-flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-slate-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M12 8v4l3 3"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <time>3 July 2023</time>
                </span>

                <span className="text-slate-300">•</span>

                <span className="text-slate-500">Blog</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">0 Comments</span>
              </div>

              <p className="text-slate-700 mb-6 leading-relaxed">{excerpt}</p>

              <div>
                {/* Static navigation to /blogpage */}
                <Link
                  href="/blogpage"
                  className="inline-flex items-center px-4 py-2 border rounded text-sm text-slate-700 hover:bg-slate-50 transition"
                >
                  Continue Reading
                  <svg
                    className="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Thumbnail (hidden on small screens) */}
            <aside className="hidden md:block md:w-64 lg:w-72 flex-shrink-0">
              <div className="relative w-full h-36 rounded border border-slate-100 overflow-hidden">
                <Image src={thumb} alt="Post thumbnail" fill className="object-cover" />
              </div>
            </aside>
          </div>

          <hr className="mt-10 border-t border-slate-100" />
        </article>
      </section>
      <Footer/>
      
   </main>
  );
}