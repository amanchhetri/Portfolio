import { beatlab, fireseason, lastearth } from '../assets';

export const RESUME = {
  href: '/Aman_Chhetri_Resume_2026.pdf',
  file: 'Aman_Chhetri_Resume_2026.pdf',
};

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'projects',
    title: 'Projects',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  { title: 'Frontend', note: 'React, TypeScript, Next.js, Redux Toolkit, TanStack Query' },
  { title: 'Backend', note: 'Node.js, Express, PostgreSQL, Redis, WebSockets' },
  { title: 'AI products', note: 'LLM agents and generative video pipelines' },
  { title: 'Geospatial', note: 'Deck.gl, Google Maps API, tile-based rendering' },
];

const technologies = [
  {
    name: 'JavaScript',
  },
  {
    name: 'TypeScript',
  },
  {
    name: 'React',
  },
  {
    name: 'Next.js',
  },
  {
    name: 'Redux Toolkit',
  },
  {
    name: 'TanStack Query',
  },
  {
    name: 'Tailwind',
  },
  {
    name: 'Node.js',
  },
  {
    name: 'PostgreSQL',
  },
  {
    name: 'Redis',
  },
  {
    name: 'Deck.gl',
  },
  {
    name: 'Docker',
  },
];

const experiences = [
  {
    title: 'Software Engineer (MERN)',
    company_name: 'TalkValley EdTech',
    date: 'Aug 2020 - Dec 2021',
  },
  {
    title: 'Software Engineer (Frontend)',
    company_name: 'Tark Technologies',
    date: 'Jan 2022 - Dec 2022',
  },
  {
    title: 'Frontend Developer',
    company_name: 'Lepton Software',
    date: 'Feb 2023 - Nov 2025',
  },
  {
    title: 'Full-Stack Engineer, Bullet',
    company_name: 'Zee Entertainment Enterprises Limited',
    date: 'Dec 2025 - Present',
  },
];

const projects = [
  {
    id: 'project-9',
    name: 'Last Earth',
    description:
      'Two Earths on a collision course, one shared vote: save yours or sacrifice it. Then watch the collision play out live in 3D.',
    tags: [
      {
        name: 'nextjs',
        color: 'blue-text-gradient',
      },
      {
        name: 'threejs',
        color: 'green-text-gradient',
      },
      {
        name: 'glsl',
        color: 'pink-text-gradient',
      },
    ],
    image: lastearth,
    // The code is private, so this points at the profile and no Code button shows.
    repo: 'https://github.com/amanchhetri',
    demo: 'https://last-earth-friends.vercel.app/solo',
  },
  {
    id: 'project-8',
    name: 'Fire Season',
    description:
      '8.2 million NASA fire detections over India, 2012 to 2025, on one map. Scrub, play and filter them all on the GPU without lag.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'deckgl',
        color: 'green-text-gradient',
      },
      {
        name: 'webgl',
        color: 'pink-text-gradient',
      },
    ],
    image: fireseason,
    repo: 'https://github.com/amanchhetri/fire-season',
    demo: 'https://fire-season.vercel.app/',
  },
  {
    id: 'project-7',
    name: 'BeatLab',
    description:
      'A mini DAW in the browser: step sequencer, piano roll, playlist arranger, genre presets and WAV export. No install.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'typescript',
        color: 'green-text-gradient',
      },
      {
        name: 'tonejs',
        color: 'pink-text-gradient',
      },
    ],
    image: beatlab,
    repo: 'https://github.com/amanchhetri/beatlab',
    demo: 'https://beatlab-eight.vercel.app/',
  },
];

export { services, technologies, experiences, projects };
