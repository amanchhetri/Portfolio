import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '../lib/cn';
import { Target } from './marks';

// One entry per plate; `ink` is the patch it owns on the colour bar.
export const PLATES = [
  { id: 'top', name: 'Name', ink: 'bg-paper' },
  { id: 'about', name: 'About', ink: 'bg-violet' },
  { id: 'work', name: 'Work', ink: 'bg-teal' },
  { id: 'experience', name: 'Experience', ink: 'bg-pink' },
  { id: 'skills', name: 'Toolkit', ink: 'bg-violet' },
  { id: 'contact', name: 'Contact', ink: 'bg-teal' },
];

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

// Which block sits under the top and bottom edges of the viewport (for the
// crop-mark colour) and which plate owns the middle of it.
function useChrome() {
  const [state, setState] = useState({ top: 'dark', bottom: 'dark', plate: 0 });

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const blocks = document.querySelectorAll('[data-tone]');
      const vh = window.innerHeight;
      const next = { top: 'dark', bottom: 'dark', plate: 0 };
      blocks.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 20 && r.bottom > 20) next.top = el.dataset.tone;
        if (r.top <= vh - 20 && r.bottom > vh - 20) next.bottom = el.dataset.tone;
        if (el.dataset.plate && r.top <= vh / 2) next.plate = Number(el.dataset.plate);
      });
      setState((prev) =>
        prev.top === next.top && prev.bottom === next.bottom && prev.plate === next.plate ? prev : next,
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return state;
}

const tone = (t) => (t === 'light' ? 'text-sheet' : 'text-paper');
const CORNER = 'pointer-events-none fixed z-40 h-5 w-5 border-current transition-colors duration-300';
// Every mark sits on its own slug of black stock, so it reads over any flood
// or any type that scrolls beneath it.
const SLUG = 'bg-sheet text-paper';

// The press sheet's furniture. Every mark does a job: the nav, the colour bar
// (one ink patch per plate, laid down as you pass it), and the plate counter.
export default function PressFrame() {
  const { top, bottom, plate } = useChrome();
  const { scrollYProgress } = useScroll();
  const spin = useTransform(scrollYProgress, [0, 1], [0, 540]);

  return (
    <>
      <span aria-hidden="true" className={cn(CORNER, tone(top), 'left-2 top-2 border-l-2 border-t-2')} />
      <span aria-hidden="true" className={cn(CORNER, tone(top), 'right-2 top-2 border-r-2 border-t-2')} />
      <span aria-hidden="true" className={cn(CORNER, tone(bottom), 'bottom-2 left-2 border-b-2 border-l-2')} />
      <span aria-hidden="true" className={cn(CORNER, tone(bottom), 'bottom-2 right-2 border-b-2 border-r-2')} />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between px-[max(4vw,16px)] pt-4 md:pt-5">
        <a href="#top" className={cn(SLUG, 'mark pointer-events-auto whitespace-nowrap px-3 py-[0.95rem] font-bold')}>
          Aman<span className="hidden sm:inline"> Chhetri</span>
        </a>
        <nav aria-label="Sections" className="pointer-events-auto">
          <ul className={cn(SLUG, 'flex')}>
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={PLATES[plate].id === item.id ? 'true' : undefined}
                  className="mark block px-3 py-[0.95rem] transition-colors duration-200 hover:bg-paper hover:text-sheet aria-[current]:bg-paper aria-[current]:font-bold aria-[current]:text-sheet md:px-4">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-end justify-between px-[max(4vw,16px)] pb-4 md:pb-5">
        <ol aria-hidden="true" className={cn(SLUG, 'flex gap-[3px] p-[6px]')}>
          {PLATES.map((p, i) => (
            <li
              key={p.id}
              className={cn(
                'h-3 w-5 border border-paper transition-colors duration-500 md:h-4 md:w-8',
                i <= plate ? p.ink : 'bg-transparent',
              )}
            />
          ))}
        </ol>
        <div className={cn(SLUG, 'flex items-center gap-3 py-1 pl-3 pr-2')}>
          <p aria-live="polite" className="flex items-baseline gap-2">
            <span className="sr-only">Section </span>
            <span className="display text-[1.5rem] leading-none md:text-[2rem]">
              {String(plate + 1).padStart(2, '0')}
              <span className="text-paper/60">/{String(PLATES.length).padStart(2, '0')}</span>
            </span>
            <span className="mark hidden sm:inline">{PLATES[plate].name}</span>
          </p>
          <motion.span style={{ rotate: spin }} className="block h-6 w-6">
            <Target className="h-full w-full" />
          </motion.span>
        </div>
      </div>
    </>
  );
}
