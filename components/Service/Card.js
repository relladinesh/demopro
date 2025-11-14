'use client';

import React from 'react';

/**
 * ServicesGrid
 *
 * Renders a 2-column (desktop) grid of service cards with centered icons,
 * large titles and muted descriptions. Background uses a pale pink gutter
 * to match the provided visuals.
 *
 * Icons are now image tags (place images in public/images/icons/).
 *
 * Props:
 * - items: Array<{ id, title, description, icon?: string }>
 *
 * Usage:
 * <ServicesGrid />
 */

const DefaultIcon = ({ src, alt, children }) => (
  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-slate-100 text-slate-700">
    {src ? (
      <img src={src} alt={alt || ''} className="w-7 h-7 object-contain" />
    ) : (
      children
    )}
  </div>
);

export default function ServicesGrid({ items }) {
  const list = items ?? [
    {
      id: 'app-dev',
      title: 'Application Development Services',
      description:
        'SR Consulting provides end-to-end application development services spanning initial planning and design through development, testing, deployment and maintenance.',
      icon: '/images/icons/grid.svg',
    },
    {
      id: 'db',
      title: 'Database Services',
      description:
        'SR Consulting offers database services spanning proprietary and open source databases: administration, configuration, migration, optimization and troubleshooting.',
      icon: '/images/icons/db.svg',
    },
    {
      id: 'cloud',
      title: 'Cloud Services',
      description:
        'SR Consulting offers end-to-end public, private and hybrid cloud services including consulting, migration, managed services and security.',
      icon: '/images/icons/cloud.svg',
    },
    {
      id: 'it-consult',
      title: 'IT Consulting Services',
      description:
        'SR Consulting provides expert IT consulting to help organizations plan, build and optimize technology infrastructure: strategy, architecture and process improvement.',
      icon: '/images/icons/laptop.svg',
    },
    {
      id: 'analytics',
      title: 'Analytics & BI',
      description:
        'Data analytics, reporting and BI solutions for actionable insights and better decision-making across teams and products.',
      icon: '/images/icons/analytics.svg',
    },
    {
      id: 'devops',
      title: 'DevOps & Automation',
      description:
        'Continuous delivery, CI/CD pipelines, containerization and infrastructure automation to help teams ship faster and reliably.',
      icon: '/images/icons/devops.svg',
    },
  ];

  return (
    <section className="bg-pink-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((it) => (
            <article
              key={it.id}
              className="bg-white p-10 shadow-sm hover:shadow-md transition-shadow rounded-sm border border-white"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-6">
                  <DefaultIcon src={it.icon} alt={it.title} />
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 mb-4">{it.title}</h3>

                <p className="text-slate-500 leading-relaxed">{it.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}