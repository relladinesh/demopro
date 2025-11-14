'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

/**
 * PostPreview
 *
 * Simple blog post preview that matches the screenshot:
 * - Title, meta line, excerpt and "Continue Reading" button.
 * - Thumbnail on the right (hidden on very small screens).
 * - Clicking "Continue Reading" navigates to /blog/post1 (post folder).
 *
 * Usage:
 * <PostPreview />
 *
 * Make sure you have these images in public/images/:
 * - /images/post-thumb.jpg         (thumbnail shown on preview)
 * - /images/post-full-1.jpg        (first full image)
 * - /images/post-full-2.jpg        (second full image that post page will show)
 */

export default function PostPreview({
  title = 'Hello world!',
  excerpt = 'Welcome to WordPress. This is your first post. Edit or delete it, then start writing!',
  postSlug = 'post1',
  thumb = '/images/post-thumb.jpg',
}) {
  return (
    <article className="max-w-5xl mx-auto px-6 py-12">
      <div className="md:flex md:items-start gap-8">
        <div className="md:flex-1">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">{title}</h1>

          <div className="flex items-center text-sm text-slate-500 mb-6 space-x-4">
            <span className="inline-flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 12a5 5 0 100-10 5 5 0 000 10z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Sixth Revolution Consulting &amp; IT Services Pvt Ltd
            </span>

            <span className="text-slate-300">•</span>

            <span className="inline-flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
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
            <Link href={`/blog/${postSlug}`}>
              <a className="inline-flex items-center px-4 py-2 border rounded text-sm text-slate-700 hover:bg-slate-50 transition">
                Continue Reading
                <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </Link>
          </div>
        </div>

        {/* Thumbnail */}
        <aside className="hidden md:block md:w-64 lg:w-72 flex-shrink-0">
          <div className="relative w-full h-36 rounded border border-slate-100 overflow-hidden">
            <Image src={thumb} alt="Post thumbnail" fill className="object-cover" />
          </div>
        </aside>
      </div>

      <hr className="mt-10 border-t border-slate-100" />
    </article>
  );
}