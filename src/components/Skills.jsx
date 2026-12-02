import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { technologies } from '../constants';
import { useReducedMotionPref } from '../lib/lenisContext';
import { cn } from '../lib/cn';
import { Stock } from './marks';

const N = technologies.length;
const MID = (N - 1) / 2;
const SWATCHES = [
  'bg-teal text-sheet',
  'bg-pink text-sheet',
  'bg-violet text-paper',
  'bg-paper text-sheet',
];
const pad = (n) => String(n).padStart(2, '0');

// One strip of the fan deck. All strips share a pivot at the bottom rivet.
function Strip({ tech, index, open, step }) {
  const rotate = useTransform(open, (v) => (index - MID) * step * v);
  return (
    <motion.li
      className={cn(
        'absolute bottom-0 left-1/2 flex h-full w-[var(--strip)] origin-bottom flex-col items-start gap-3 border-2 border-sheet pl-[0.3em] pt-4 md:pl-[0.55em]',
        SWATCHES[index % SWATCHES.length],
      )}
      style={{ rotate, marginLeft: 'calc(var(--strip) / -2)', zIndex: index }}
      whileHover={{ y: -26 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}>
      <span className="mark font-bold">{pad(index + 1)}</span>
      <span className="display text-[clamp(0.72rem,1.45vw,1.4rem)] [writing-mode:vertical-rl]">{tech.name}</span>
    </motion.li>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  const [narrow] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const openRaw = useTransform(p, [0.04, 0.72], [0, 1], { clamp: true });
  const openSpring = useSpring(openRaw, { stiffness: 110, damping: 14 });
  const titleX = useTransform(p, [0, 1], ['0vw', '-4vw']);
  const fullyOpen = useMotionValue(1);
  const step = narrow ? 4.3 : 10.5;

  return (
    <section
      ref={ref}
      id="skills"
      data-plate="4"
      data-tone="dark"
      className={cn('relative bg-sheet text-paper', !reduced && 'h-[230vh]')}>
      <Stock />
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-[max(6vw,28px)] pt-[13vh]">
        <motion.h2 className="display whitespace-nowrap text-[clamp(3rem,14vw,16rem)]" style={{ x: reduced ? 0 : titleX }}>
          Toolkit
        </motion.h2>
        <p className="mt-5 max-w-[26ch] text-[1rem] text-paper/90">
          Twelve tools I reach for most. Scroll to fan the deck open.
        </p>

        <ul
          className="absolute bottom-[12vh] left-0 h-[min(44vh,380px)] w-full md:h-[min(58vh,560px)]"
          style={{ '--strip': narrow ? '12.5vw' : 'clamp(74px, 7.4vw, 118px)' }}>
          {technologies.map((tech, i) => (
            <Strip key={tech.name} tech={tech} index={i} open={reduced ? fullyOpen : openSpring} step={step} />
          ))}
          {/* The rivet the deck turns on. */}
          <li aria-hidden="true" className="absolute bottom-3 left-1/2 z-20 h-5 w-5 -translate-x-1/2 rounded-full border-[5px] border-sheet bg-paper" />
        </ul>
      </div>
    </section>
  );
}
