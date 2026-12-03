import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RESUME } from '../constants';
import { useReducedMotionPref } from '../lib/lenisContext';
import { BallsView } from '../three/objects';
import { Arrow, HalftoneEdge } from './marks';

const EMAIL = 'gattiflab@gmail.com';
const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/amanchhetri' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/aman-chhetri/' },
  { name: 'LeetCode', href: 'https://leetcode.com/u/gattiflab/' },
];

// A headline line that rises out of its own baseline as the section arrives.
function Rise({ children, p, from, to }) {
  const reduced = useReducedMotionPref();
  const y = useTransform(p, [from, to], ['108%', '0%'], { clamp: true });
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="block" style={{ y: reduced ? 0 : y }}>
        {children}
      </motion.span>
    </span>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 90%', 'start 15%'] });

  return (
    <>
      <div data-tone="dark" className="bg-sheet">
        <HalftoneEdge ink="var(--pink)" flip />
      </div>
      <section
        ref={ref}
        id="contact"
        data-plate="5"
        data-tone="light"
        className="relative overflow-hidden bg-pink px-[max(6vw,28px)] pb-[16vh] pt-[14vh] text-sheet">
        <BallsView className="pointer-events-none absolute right-0 top-[3vh] h-[30vh] w-[44vw] md:top-[11vh] md:h-[60vh] md:w-[42vw]" />

        <h2 className="display relative text-[19vw]">
          <Rise p={p} from={0} to={0.7}>
            Let&apos;s
          </Rise>
          <Rise p={p} from={0.2} to={1}>
            talk.
          </Rise>
        </h2>

        <p className="mt-[6vh] max-w-[44ch] text-[1.1rem] font-medium">
          Have an idea, a role, or a project in mind? Send me a line. I&apos;m usually quick to reply.
        </p>

        <a
          href={`mailto:${EMAIL}`}
          className="group mt-[5vh] inline-flex max-w-full items-center gap-[0.3em] border-b-[0.1em] border-sheet pb-[0.08em] text-[clamp(1.25rem,5.2vw,5.5rem)] font-black leading-none tracking-[-0.03em] transition-colors duration-200 [font-stretch:125%] hover:bg-sheet hover:text-pink">
          <span className="truncate">{EMAIL}</span>
          <Arrow className="h-[0.7em] w-[0.7em] shrink-0 transition-transform duration-300 group-hover:translate-x-[0.12em] group-hover:-translate-y-[0.12em]" />
        </a>

        <ul className="mt-[7vh] flex flex-wrap gap-3">
          <li>
            <a
              href={RESUME.href}
              download={RESUME.file}
              className="mark inline-flex items-center gap-2 border-2 border-sheet bg-sheet px-4 py-3 font-bold text-pink transition-colors duration-200 hover:bg-transparent hover:text-sheet">
              Download resume
              <Arrow className="h-4 w-4 rotate-90" />
            </a>
          </li>
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="mark inline-flex items-center gap-2 border-2 border-sheet px-4 py-3 font-bold transition-colors duration-200 hover:bg-sheet hover:text-pink">
                {s.name}
                <Arrow className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer data-tone="dark" className="mark flex flex-wrap justify-between gap-x-8 gap-y-2 bg-sheet px-[max(6vw,28px)] pb-20 pt-8 text-paper/90">
        <p>© {new Date().getFullYear()} Aman Chhetri</p>
        <p>Three inks on black stock. Set in Archivo and Martian Mono.</p>
      </footer>
    </>
  );
}
