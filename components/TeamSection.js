'use client';

import React from 'react';
import { teamMembers } from './teamDate';

/**
 * TeamSection
 *
 * Renders a responsive grid of team cards from the teamMembers array.
 * - On small screens it's 1 column, on md it's 2, on lg it's 4 (adjust as needed).
 * - Images are loaded from the `img` property (place your images inside public/images/).
 *
 * Usage:
 *  <TeamSection />
 *
 * To customize, edit components/teamData.js or pass a custom list via props.
 */

export default function TeamSection({ members = teamMembers }) {
  return (
    <section className="w-full bg-amber-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900">Meet our Team</h2>
          <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
            Our most talented and expert IT professionals, with their unwavering dedication and innovative mindset,
            have played a pivotal role in maintaining the company’s success and growth for years.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((m) => (
            <article key={m.id} className="bg-white rounded-md shadow-sm overflow-hidden border border-slate-50">
              <div className="w-full aspect-[4/5] bg-slate-50 flex items-center justify-center">
                {/* Use regular <img/> to keep behavior consistent with your codebase */}
                <img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-slate-900">{m.name}</h3>
                {m.role && <p className="text-sm text-slate-500 mt-1">{m.role}</p>}
                {m.bio && <p className="text-sm text-slate-600 mt-3">{m.bio}</p>}
              </div>
            </article>
          ))}
        </div>
        
      </div>
      
    </section>
  );
}