import {
  soundboard,
  pictureyard,
  leptonmaps,
  cryptosky,
  mentorstudents,
} from '../assets';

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
  { title: 'Frontend', note: 'React, Next.js, Redux, TypeScript' },
  { title: 'Backend', note: 'Node.js, REST APIs, PostgreSQL, MongoDB' },
  { title: 'UI/UX', note: 'Figma through to production' },
  { title: 'AI products', note: 'AI-powered tools, including video generation' },
];

const technologies = [
  {
    name: 'HTML',
  },
  {
    name: 'CSS',
  },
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
    name: 'Redux',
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
    name: 'Git',
  },
  {
    name: 'Figma',
  },
  {
    name: 'MongoDB',
  },
];

const experiences = [
  {
    title: 'Software Engineer (MERN)',
    company_name: 'TalkValley EdTech',
    date: 'Aug 2020 - Dec 2021',
  },
  {
    title: 'Software Engineer',
    company_name: 'Tark Technologies',
    date: 'Jan 2022 - Dec 2022',
  },
  {
    title: 'Frontend Developer',
    company_name: 'Lepton Software',
    date: 'Feb 2023 - Oct 2025',
  },
  {
    title: 'Frontend Developer',
    company_name: 'Zee Entertainment Enterprises Limited',
    date: 'Dec 2025 - Present',
  },
];

const projects = [
  {
    id: 'project-5',
    name: 'Lepton Maps',
    description:
      'A GeoIntelligence SaaS platform for map and location data services.',
    tags: [
      {
        name: 'nextjs',
        color: 'blue-text-gradient',
      },
      {
        name: 'supabase',
        color: 'green-text-gradient',
      },
      {
        name: 'css',
        color: 'pink-text-gradient',
      },
    ],
    image: leptonmaps,
    repo: 'https://github.com/amanchhetri/',
    demo: 'https://leptonmaps.com/',
  },
  {
    id: 'project-6',
    name: 'MentorStudents',
    description:
      'Connects students with college mentors for an insider view of the programmes they are considering.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'mongodb',
        color: 'green-text-gradient',
      },
      {
        name: 'next',
        color: 'pink-text-gradient',
      },
    ],
    image: mentorstudents,
    repo: 'https://github.com/amanchhetri/',
    demo: 'https://mentorstudents.org/',
  },
  {
    id: 'project-4',
    name: 'Crypto Sky',
    description: 'Cryptocurrency listings with a live price graph for every coin.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'mongodb',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwind',
        color: 'pink-text-gradient',
      },
    ],
    image: cryptosky,
    repo: 'https://github.com/amanchhetri/crytpo-sky',
    demo: 'https://crytpo-sky.vercel.app/#/',
  },
  {
    id: 'project-2',
    name: 'SoundBoard',
    description:
      'Sounds triggered by keystrokes, built with Paper.js and ReactHowler.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'restapi',
        color: 'green-text-gradient',
      },
      {
        name: 'scss',
        color: 'pink-text-gradient',
      },
    ],
    image: soundboard,
    repo: 'https://github.com/amanchhetri/SoundBoard',
    demo: 'https://sound-board-eight.vercel.app/',
  },
  {
    id: 'project-3',
    name: 'PictureYard',
    description: 'A single-page image collection built with React.',
    tags: [
      {
        name: 'nextjs',
        color: 'blue-text-gradient',
      },
      {
        name: 'supabase',
        color: 'green-text-gradient',
      },
      {
        name: 'css',
        color: 'pink-text-gradient',
      },
    ],
    image: pictureyard,
    repo: 'https://github.com/amanchhetri/PictureYard',
    demo: 'https://picture-yard.vercel.app/',
  },
  // {
  //   id: 'project-4',
  //   name: 'Todo List',
  //   description: `A todo list application built with React.js provides a user-friendly interface for managing tasks and staying organized.`,
  //   tags: [
  //     {
  //       name: 'nextjs',
  //       color: 'blue-text-gradient',
  //     },
  //     {
  //       name: 'supabase',
  //       color: 'green-text-gradient',
  //     },
  //     {
  //       name: 'css',
  //       color: 'pink-text-gradient',
  //     },
  //   ],
  //   image: todolist,
  //   repo: 'https://github.com/amanchhetri/todo-list',
  //   demo: 'https://todo-app-iota-blond-86.vercel.app/',
  // },
];

export { services, technologies, experiences, projects };
