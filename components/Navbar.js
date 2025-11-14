'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';

  // Debug: uncomment to see the pathname in the browser console
  // useEffect(() => { console.log('pathname:', pathname); }, [pathname]);

  // localActive gives immediate visual feedback on click
  const [localActive, setLocalActive] = useState(pathname);
  useEffect(() => {
    setLocalActive(pathname);
    setOpen(false); // close mobile menu on route change
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // --- NEW: lock body scroll while menu is open ---
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = prev || '';
    }
    return () => {
      document.body.style.overflow = prev || '';
    };
  }, [open]);
  // --- end lock scroll ---

  const menuItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/Service', label: 'Services' },
    { href: '/products', label: 'Products' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/blog', label: 'Blog' },
  ];

  const normalize = (p) => {
    if (!p || p === '/') return '/';
    return p.replace(/\/+$/, '');
  };
  const current = normalize(localActive);
  const isActive = (href) => {
    const norm = normalize(href);
    if (norm === '/') return current === '/';
    return current === norm || current.startsWith(norm + '/');
  };

  const cx = (...parts) => parts.filter(Boolean).join(' ');

  // IMPORTANT: use the "!" (important) prefix so Tailwind output
  // takes precedence over any legacy/global CSS color rules.
  // Example: '!text-sky-500' applies `!important` to the generated color rule.
  const linkBase = 'text-slate-800 font-semibold hover:text-sky-500';
  const activeClass = '!text-sky-500 !font-bold';

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          <Link href="/" className="flex items-center" onClick={() => setLocalActive('/') } aria-label="Home">
            <img src="/logo.png" alt="SR CITS" className="h-12 w-auto" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Primary">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cx(linkBase, isActive(item.href) ? activeClass : '')}
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={() => setLocalActive(item.href)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className={cx(
                'inline-block px-4 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-md',
                isActive('/contact') ? '!ring-2 !ring-sky-200' : ''
              )}
              onClick={() => setLocalActive('/contact')}
              aria-current={isActive('/contact') ? 'page' : undefined}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-800 hover:bg-slate-100"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(v => !v)}
            >
              <div className="flex flex-col justify-center items-center h-6 w-8">
                <span className={`block h-[2px] w-6 bg-current transition-transform duration-200 ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
                <span className={`block h-[2px] w-6 bg-current my-1 transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`} />
                <span className={`block h-[2px] w-6 bg-current transition-transform duration-200 ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 transition-opacity duration-200 ${open ? 'opacity-100 pointer-events-auto z-50' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      {/* Mobile slide-in panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-200 md:hidden ${open ? 'translate-x-0 z-50' : 'translate-x-full'}`}
        aria-hidden={!open}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b">
          <Link href="/" className="flex items-center" onClick={() => { setLocalActive('/'); setOpen(false); }} aria-label="Home">
            <img src="/logo.png" alt="SR CITS" className="h-10 w-auto" />
          </Link>
          <button
            type="button"
            className="p-2 rounded-md text-slate-800 hover:bg-slate-100"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="px-6 py-6 space-y-4" aria-label="Mobile primary">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cx('block text-slate-800 font-medium', isActive(item.href) ? '!text-sky-500 !font-bold' : '')}
              onClick={() => { setLocalActive(item.href); setOpen(false); }}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-4">
            <Link
              href="/contact"
              className={cx('block text-center px-4 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-md', isActive('/contact') ? '!ring-2 !ring-sky-200' : '')}
              onClick={() => { setLocalActive('/contact'); setOpen(false); }}
              aria-current={isActive('/contact') ? 'page' : undefined}
            >
              Contact Us
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
}