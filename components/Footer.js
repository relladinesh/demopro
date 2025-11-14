'use client';

import React from 'react';

export default function Footer() {
  const quickLinks = [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Products', href: '/products' },
    { label: 'Blog', href: '/blog' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const services = [
    'Application Maintenance and Support',
    'Analytical and Reporting Services',
    'Database Support and Solutions',
    'Development Applications (DevApps)',
    'Azure Data Factory (ADF) Solutions',
  ];

  const technologies = [
    'Application Development',
    'DevOps',
    'SAP',
    'Mobile App',
    'AWS',
  ];

  return (
    <footer className="relative bg-sky-400 text-slate-900">
      <div className="flex justify-center px-6 py-12">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Column 1: About / Address / Social */}
            <div>
              <h4 className="text-lg font-semibold mb-4">SR Consulting – Focused on driving business</h4>
              <p className="text-sm text-slate-800 mb-4">
                outcomes through cutting-edge technology. Your IT partner for innovation and growth.
              </p>

              <address className="not-italic font-semibold text-sm mb-4">
                #4-125/1/34, 5th Street, Mallikarjuna Nagar,<br />
                Uppal, Hyderabad, 500039
              </address>

              <div className="flex items-center space-x-4 mt-2">
                <a href="#" aria-label="Facebook" className="text-slate-900 hover:opacity-90">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-2.9h2.2V9.3c0-2.2 1.3-3.4 3.3-3.4.95 0 1.95.17 1.95.17v2.1h-1.08c-1.06 0-1.39.66-1.39 1.33v1.6h2.36l-.38 2.9h-1.98v7A10 10 0 0022 12z" />
                  </svg>
                </a>

                <a href="#" aria-label="Instagram" className="text-slate-900 hover:opacity-90">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.5A4 4 0 1016 12a4 4 0 00-4-3.5zM18.5 6a1 1 0 110 2 1 1 0 010-2z" />
                  </svg>
                </a>

                <a href="#" aria-label="Twitter" className="text-slate-900 hover:opacity-90">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M22 5.8c-.6.3-1.2.5-1.9.6.7-.4 1.2-1 1.5-1.8-.7.4-1.5.7-2.3.9A4 4 0 0013.5 6c0 .3 0 .6.1.9C9.5 6.8 6.2 5 3.7 2.1c-.4.6-.6 1.2-.6 2 0 1.4.7 2.6 1.7 3.3-.6 0-1.1-.2-1.6-.4 0 1.9 1.4 3.5 3.2 3.9-.5.2-1 .2-1.5.1.4 1.4 1.7 2.5 3.2 2.6A8.2 8.2 0 012 19.5 11.6 11.6 0 008 21c7.5 0 11.6-6.2 11.6-11.6v-.5C20.5 7 21.3 6 22 5.8z" />
                  </svg>
                </a>

                <a href="#" aria-label="Pinterest" className="text-slate-900 hover:opacity-90">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2a10 10 0 100 20c-.5 0-1.1 0-1.6-.1-.2-.1-.4-.1-.5.1-.1.2-.4.8-.6 1-.2.2-.4.2-.7.1-1.3-.6-2.3-1.9-2.9-3.6-.6-1.9 0-4 .3-5.6.4-1.7 2.2-6.6 6.2-6 2.1.3 3.6 1.6 3.3 4-.3 2.5-1.6 4.2-1.6 4.2s.1.6.5 1c.5.4 1.7.8 2.8-.5 1.1-1.3 1.6-3.3 1.6-5.1A10 10 0 0012 2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="hover:underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-3 text-sm">
                {services.map((s) => (
                  <li key={s}>
                    <a href="/services" className="hover:underline">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Technologies */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Technologies</h4>
              <ul className="space-y-3 text-sm">
                {technologies.map((t) => (
                  <li key={t}>
                    <a href="/technologies" className="hover:underline">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* thin divider & copyright */}
          <div className="mt-12">
            <div className="border-t border-slate-700/40" />
            <div className="mt-6 text-sm text-slate-900/90 text-center">
              © {new Date().getFullYear()} SR Consulting & IT Services Pvt Ltd. All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-to-top button (bottom-left) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed left-4 bottom-6 z-50 bg-slate-700/80 text-white p-3 rounded-md shadow-lg hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-slate-900"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 15l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </footer>
  );
}