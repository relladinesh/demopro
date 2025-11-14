'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

/**
 * Static blog post page (client component)
 *
 * - This version removes the incorrect 'use server' directive that caused
 *   the "Server Actions must be async functions" error.
 * - The page is rendered as a normal component (client-side enabled with
 *   'use client' so it can safely use next/image and Link without server-action issues).
 * - It's static in the sense that it doesn't perform any server actions; the form is plain HTML.
 *
 * Save this file as: app/blogpage/page.js
 */

export default function BlogPageStatic() {
  const featuredImage = '/images/post-full-2.jpg'; // optional: put image in public/images/

  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="max-w-5xl mx-auto px-6 py-12">
        <Link href="/blog" className="inline-block mb-6 text-sm text-sky-600 hover:underline">
          &larr; Back to blog
        </Link>

        <article>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Hello world!</h1>

          {/* Meta row */}
          <div className="mb-6 border-t pt-6 text-sm text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2">
                {/* author icon */}
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 12a4 4 0 10-4-4 4 4 0 004 4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.5 20a6.5 6.5 0 0113 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Sixth Revolution Consulting &amp; IT Services Pvt Ltd
              </span>

              <span className="text-slate-300">•</span>

              <span className="inline-flex items-center gap-2">
                {/* clock icon */}
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M12 7v5l3 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                3 July 2023
              </span>

              <span className="text-slate-300">•</span>

              <span className="inline-flex items-center gap-2">
                {/* folder icon */}
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 7a2 2 0 012-2h4l2 2h6a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Blog
              </span>

              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-2">0 Comments</span>
            </div>
          </div>

          {/* Post excerpt / content */}
          <div className="text-slate-700 mb-8">
            <p>
              Welcome to WordPress. This is your first post. Edit or delete it, then start writing!
            </p>
          </div>

          <hr className="border-t border-slate-100 my-8" />

          {/* Optional featured image (keeps layout close to screenshot) */}
          

          <hr className="border-t border-slate-100 my-8" />

          {/* Leave a Reply (static form markup) */}
          <section id="comments" className="mt-8">
            <h2 className="text-2xl font-semibold mb-6">Leave a Reply</h2>

            <form action="#" method="post" className="space-y-6">
              <div>
                <label htmlFor="comment" className="sr-only">Comment</label>
                <textarea
                  id="comment"
                  name="comment"
                  placeholder="Your comment here..."
                  className="w-full rounded-md border border-slate-200 p-4 min-h-[160px]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="block">
                  <span className="sr-only">Name</span>
                  <input
                    type="text"
                    name="author"
                    placeholder="Name (required)"
                    className="w-full rounded-md border border-slate-200 px-4 py-3"
                  />
                </label>

                <label className="block">
                  <span className="sr-only">Email</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-mail (required)"
                    className="w-full rounded-md border border-slate-200 px-4 py-3"
                  />
                </label>

                <label className="block">
                  <span className="sr-only">Website</span>
                  <input
                    type="url"
                    name="url"
                    placeholder="Website"
                    className="w-full rounded-md border border-slate-200 px-4 py-3"
                  />
                </label>
              </div>

              <div className="flex items-start gap-4">
                <label className="inline-flex items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" name="save" className="w-4 h-4" />
                  Save my name, email, and website in this browser for the next time I comment.
                </label>

                <div className="ml-auto">
                  <button
                    type="submit"
                    className="inline-flex items-center px-6 py-3 rounded bg-sky-500 text-white font-semibold hover:bg-sky-600 transition"
                  >
                    POST COMMENT
                  </button>
                </div>
              </div>
            </form>
          </section>
        </article>
      </section>
       <Footer/>
    </main>
  );
}