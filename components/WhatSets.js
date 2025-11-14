'use client';

import React from 'react';

/**
 * ServicesAndTechnologies
 *
 * A responsive "What Sets Us Apart / Services & Technologies" section that matches the provided design:
 * - 3-column layout on desktop: left (features + training), center (image), right (delivery formats + technologies)
 * - stacked layout on small screens
 * - Accepts optional props to make content dynamic; defaults reproduce the screenshot
 *
 * Usage:
 * <ServicesAndTechnologies
 *   features={[...]}
 *   delivery={[...]}
 *   technologies={[...]}
 *   imageSrc="/images/your-image.jpg"
 * />
 */

export default function ServicesAndTechnologies({
  features = [
    'Instructors with 7–15 years of experience',
    'Hands-on learning with real projects',
    'Resume building and career mentorship',
    'Live classes and 24/7 learning support',
    'End-to-end software development for businesses',
  ],
  trainingTargets = [
    'Students and Graduates',
    'Working Professionals',
    'Corporate Teams',
  ],
  delivery = [
    'Live Online Training',
    'Classroom Training (in select cities)',
    'On-site Corporate Training',
    'Self-paced Learning (coming soon)',
  ],
  technologies = [
    'Full Stack Web Development',
    'Java / Spring Boot',
    'Python / Django / Flask',
    'React, Angular, Vue.js',
    'DevOps: Docker, Kubernetes, Jenkins',
    'Data Science & AI',
    'Cloud: AWS, GCP, Azure',
  ],
  imageSrc = '/images/services-center.jpg',
  imageAlt = 'team working on laptops',
}) {
  return (
    <section className="w-full bg-sky-100">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="text-left mb-10">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">What Sets Us Apart</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left column */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-700 mb-4">What Sets Us Apart</h3>

              <ul className="list-disc list-inside text-slate-600 space-y-3 pl-2">
                {features.map((f, i) => (
                  <li key={i} className="text-sm md:text-base">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Training Services</h4>
              <p className="text-slate-600 mb-4">
                We offer a wide range of training courses tailored to:
              </p>

              <ul className="list-disc list-inside text-slate-700 space-y-2 pl-2">
                {trainingTargets.map((t, i) => (
                  <li key={i} className="font-semibold text-sm md:text-base">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center image */}
          <div className="flex justify-center items-center">
            <div className="w-full max-w-xs md:max-w-sm lg:max-w-md shadow-lg overflow-hidden bg-white">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="w-full h-full object-cover block"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-700 mb-4">Delivery Formats</h3>
              <ul className="list-disc list-inside text-slate-600 space-y-3 pl-2">
                {delivery.map((d, i) => (
                  <li key={i} className="text-sm md:text-base">{d}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-slate-700 mb-4">Technologies Covered</h4>
              <ul className="list-disc list-inside text-slate-600 space-y-2 pl-2">
                {technologies.map((tech, i) => (
                  <li key={i} className="text-sm md:text-base">{tech}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}