'use client';

/**
 * teamData.js
 *
 * Export a simple array of team member objects.
 * Each object:
 *  - id: unique id
 *  - name: display name
 *  - role: job title (optional)
 *  - img: path or absolute URL (place images in public/images/)
 *  - bio: short description (optional)
 *
 * Edit this list to add/remove team members.
 */

export const teamMembers = [
  {
    id: 't1',
    name: 'Saroja R',
    role: 'Founder & CEO',
    img: '/images/team-1.jpg',
    bio: 'Founder and visionary leading product, strategy and client relationships.',
  },
  {
    id: 't2',
    name: 'Ananya P',
    role: 'Lead Developer',
    img: '/images/team-2.jpg',
    bio: 'Full-stack developer focusing on scalable solutions and APIs.',
  },
  {
    id: 't3',
    name: 'Ramesh K',
    role: 'Project Manager',
    img: '/images/team-3.jpg',
    bio: 'Ensures timely delivery and strong client communication.',
  },
  {
    id: 't4',
    name: 'Priya S',
    role: 'UX Designer',
    img: '/images/team-4.jpg',
    bio: 'Designs user-friendly interfaces and delightful experiences.',
  },
  // add/remove objects as needed
];