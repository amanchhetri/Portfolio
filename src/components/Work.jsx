import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { projects } from '../constants';
import { useReducedMotionPref } from '../lib/lenisContext';
import { RingView } from '../three/objects';
import { Arrow, Crop, Stock } from './marks';

const INKS = ['var(--teal)', 'var(--pink)', 'var(--violet)'];
const N = projects.length;
const pad = (n) => String(n).padStart(2, '0');
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeIn = (t) => t * t * (3 - 2 * t);
const host = (url) => new URL(url).host.replace(/^www\./, '');
// A repo link that only points at the profile is not this project's code.
const hasRepo = (url) => new URL(url).pathname.replace(/\/$/, '').split('/').length > 2;

function SheetFace({ project, index, tone: toneProp }) {
  const ink = INKS[index % INKS.length];
  // Without a tone the sheet shows in full colour (the flat, reduced-motion layout).
  const still = useMotionValue(0);
  const tone = toneProp ?? still;
  const filter = useTransform(tone, (t) => `grayscale(${t}) contrast(${1 + t * 0.3})`);
  const dots = useTransform(tone, (t) => t * 0.6);
  return (
    <div className="absolute inset-0 border-2 border-paper bg-sheet" style={{ boxShadow: `14px 14px 0 ${ink}` }}>
      <div className="absolute inset-0 bottom-9 overflow-hidden">
        <motion.img
          src={project.image}
          alt={`${project.name} screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
          style={{ filter }}
        />
        {/* Printed in one ink through a halftone screen until it reaches the top of the pile. */}
        <motion.div aria-hidden="true" className="absolute inset-0 mix-blend-multiply" style={{ background: ink, opacity: tone }} />
        <motion.div
          aria-hidden="true"
          className="halftone absolute inset-0"
          style={{ opacity: dots, '--dot': 'var(--sheet)', '--cell': '6px', '--r': '38%' }}
        />
      </div>
      <p className="mark absolute inset-x-0 bottom-0 flex h-9 items-center justify-between bg-paper px-3 font-bold text-sheet">
        <span className="whitespace-nowrap">
          Sheet {pad(index + 1)}/{pad(N)}
        </span>
        <span className="truncate pl-4">{host(project.demo)}</span>
      </p>
    </div>
  );
}

function Sheet({ project, index, pn }) {
  // d > 0: this many sheets are still on top of it. d < 0: it is being pulled off.
  const d = useTransform(pn, (v) => index - v);
  const side = index % 2 ? 1 : -1;
  const x = useTransform(d, (v) => Math.max(0, v) * 16 - easeIn(clamp01(-v)) * window.innerWidth * 0.42);
  const y = useTransform(d, (v) => Math.max(0, v) * 14 - easeIn(clamp01(-v)) * window.innerHeight * 1.15);
  const rotateZ = useTransform(d, (v) => side * Math.min(Math.max(0, v), 3) * 1.5 - easeIn(clamp01(-v)) * 17);
  const rotateX = useTransform(d, (v) => easeIn(clamp01(-v)) * 42);
  const tone = useTransform(d, (v) => clamp01(v * 1.6));
  return (
    <motion.div
      className="absolute inset-0"
      style={{ x, y, rotateZ, rotateX, transformPerspective: 1600, zIndex: N - index }}>
      <SheetFace project={project} index={index} tone={tone} />
    </motion.div>
  );
}

function Links({ project }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href={project.demo}
        target="_blank"
        rel="noreferrer"
        className="mark inline-flex items-center gap-2 bg-teal px-4 py-3 font-bold text-sheet transition-colors duration-200 hover:bg-paper">
        Live site
        <Arrow className="h-4 w-4" />
      </a>
      {hasRepo(project.repo) && (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="mark inline-flex items-center gap-2 border-2 border-paper px-4 py-3 font-bold transition-colors duration-200 hover:bg-paper hover:text-sheet">
          Code
          <Arrow className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

function Tags({ project }) {
  return (
    <ul className="mark mt-5 flex flex-wrap gap-x-4 gap-y-1 text-paper/90">
      {project.tags.map((t) => (
        <li key={t.name}>{t.name}</li>
      ))}
    </ul>
  );
}

function Pinned() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // One viewport of scroll per sheet; the last sheet holds for the final one.
  const pn = useTransform(p, (v) => Math.min(N - 1, v * N));
  useMotionValueEvent(pn, 'change', (v) => setActive(Math.min(N - 1, Math.floor(v + 0.35))));
  const project = projects[active];

  return (
    <div ref={ref} style={{ height: `${(N + 1) * 100}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-[max(6vw,28px)] pb-[11vh] pt-[11vh] md:pt-[13vh]">
        <RingView className="pointer-events-none absolute right-[2vw] top-[10vh] aspect-square w-[24vw] md:top-[11vh] md:w-[14vw]" />

        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)_auto] gap-x-12 gap-y-5 md:grid-cols-12 md:grid-rows-[auto_minmax(0,1fr)]">
          <h2 className="display text-[clamp(1.8rem,3.6vw,3.8rem)] md:col-span-4">Selected work</h2>
          <div className="relative z-20 order-3 min-w-0 md:order-none md:col-span-4 md:col-start-1 md:row-start-2 md:self-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
                <h3
                  className="display whitespace-nowrap text-[clamp(1.35rem,4.6vw,5rem)] [text-shadow:4px_4px_0_var(--sheet)]"
                  style={{ color: INKS[active % INKS.length] }}>
                  {project.name}
                </h3>
                <p className="mt-4 max-w-[40ch] text-[1rem] text-paper/90">{project.description}</p>
                <Tags project={project} />
                <Links project={project} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative order-2 mx-3 mb-8 min-h-[26vh] mt-5 md:order-none md:col-span-8 md:col-start-5 md:row-span-2 md:row-start-1 md:mx-6 md:mb-12 md:mt-[3vh]">
            <Crop className="text-paper" />
            {projects.map((proj, i) => (
              <Sheet key={proj.id} project={proj} index={i} pn={pn} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Reduced motion: the same sheets, laid out flat one after another.
function Flat() {
  return (
    <div className="px-[max(6vw,28px)] py-[14vh]">
      <h2 className="display text-[clamp(2.2rem,6.4vw,7rem)]">Selected work</h2>
      <ul className="mt-[8vh] space-y-[12vh]">
        {projects.map((project, i) => (
          <li key={project.id} className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4 md:self-end">
              <h3 className="display text-[clamp(1.9rem,4.2vw,4.4rem)]" style={{ color: INKS[i % INKS.length] }}>
                {project.name}
              </h3>
              <p className="mt-4 max-w-[40ch] text-paper/90">{project.description}</p>
              <Tags project={project} />
              <Links project={project} />
            </div>
            <div className="relative aspect-[16/10] md:col-span-8">
              <SheetFace project={project} index={i} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Work() {
  const reduced = useReducedMotionPref();
  return (
    <section id="work" data-plate="2" data-tone="dark" className="relative bg-sheet text-paper">
      <Stock />
      {reduced ? <Flat /> : <Pinned />}
    </section>
  );
}
