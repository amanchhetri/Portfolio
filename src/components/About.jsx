import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { services } from '../constants';
import { useReducedMotionPref } from '../lib/lenisContext';
import { HalftoneEdge, Target } from './marks';

const LINES = ['I build', 'product', 'interfaces', 'people use.'];

// One line of the statement, laid down like an ink pass: a wipe from the left
// with a pink plate that starts out of register and slides home.
function PrintLine({ text, last }) {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 94%', 'start 48%'] });
  const clipPath = useTransform(p, (v) => `inset(-12% ${100 - v * 100}% -12% 0)`);
  const ghostX = useTransform(p, [0, 1], ['4.5vw', '0vw']);
  const ghostOpacity = useTransform(p, [0.75, 1], [1, 0]);

  if (reduced) {
    return <span className={last ? 'block text-teal' : 'block'}>{text}</span>;
  }
  return (
    <span ref={ref} className="relative block">
      <motion.span aria-hidden="true" className="absolute inset-0 text-pink" style={{ x: ghostX, opacity: ghostOpacity, clipPath }}>
        {text}
      </motion.span>
      <motion.span className={last ? 'relative block text-teal' : 'relative block'} style={{ clipPath }}>
        {text}
      </motion.span>
    </span>
  );
}

const FACTS = [
  { n: '6', label: 'years' },
  { n: '4', label: 'companies' },
  { n: '3', label: 'live projects' },
  { n: '12', label: 'tools' },
];

// The numbers, set as one giant line that the scroll drags sideways.
function Ticker() {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(p, [0, 1], ['4%', '-52%']);
  const run = [...FACTS, ...FACTS];
  return (
    <div ref={ref} data-tone="dark" className="relative overflow-hidden bg-sheet pb-[9vh]">
      <HalftoneEdge ink="var(--violet)" />
      <p className="sr-only">Six years, four companies, three live projects, twelve tools.</p>
      <motion.div
        aria-hidden="true"
        className="display flex w-max items-center gap-[4vw] whitespace-nowrap pt-[7vh] text-[clamp(4rem,15vw,17rem)]"
        style={{ x: reduced ? 0 : x }}>
        {run.map((f, i) => (
          <span key={i} className="flex items-center gap-[4vw]">
            <span>
              <span className="text-teal">{f.n}</span> <span className="outline-type text-paper">{f.label}</span>
            </span>
            <Target className="h-[0.42em] w-[0.42em] text-pink" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function About() {
  return (
    <>
      <section
        id="about"
        data-plate="1"
        data-tone="dark"
        className="relative bg-violet px-[max(6vw,28px)] pb-[14vh] pt-[16vh] text-paper">
        {/* A darker screen of dots bleeding in from the corner, so the flood is printed rather than filled. */}
        <div
          aria-hidden="true"
          className="halftone pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_top_right,transparent_45%,black)]"
          style={{ '--dot': 'var(--sheet)', '--cell': '12px', '--r': '46%' }}
        />
        <h2 className="display relative text-[clamp(2.2rem,9.4vw,11rem)]">
          {LINES.map((text, i) => (
            <PrintLine key={text} text={text} last={i === LINES.length - 1} />
          ))}
        </h2>

        <div className="relative mt-[12vh] grid gap-x-10 gap-y-14 md:grid-cols-12">
          <div className="space-y-5 text-[1.05rem] leading-[1.6] md:col-span-6">
            <p className="max-w-[62ch]">
              I&apos;m a full-stack engineer with six years of building scalable web applications and AI-powered
              products, mostly in React, TypeScript and Node.js, with PostgreSQL and Redis behind them.
            </p>
            <p className="max-w-[62ch]">
              At Bullet, Zee Entertainment, I build Trinetra AI, an AI filmmaking studio: a conversational LLM agent,
              a script-to-screen video pipeline and generation studios across 14 model providers. Before that I
              built multi-tenant platforms and geospatial visualization with Deck.gl and the Google Maps API.
            </p>
          </div>

          <ul className="md:col-span-5 md:col-start-8">
            {services.map((s) => (
              <li
                key={s.title}
                className="flex flex-col gap-2 border-t-2 border-paper py-5 last:border-b-2">
                <span className="display text-[clamp(1.5rem,2.6vw,2.4rem)]">{s.title}</span>
                <span className="mark text-paper/90">{s.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Ticker />
    </>
  );
}
