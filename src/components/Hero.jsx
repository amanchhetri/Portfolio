import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { RESUME } from '../constants';
import { useReducedMotionPref } from '../lib/lenisContext';
import { HeroView } from '../three/objects';
import { Arrow, Check, HalftoneEdge } from './marks';

// Where each ink plate sits when fully out of register (vw / degrees).
const PLATES = [
  { ink: 'var(--teal)', x: -5.4, y: -3.4, rx: 12, ry: -26, rz: -3, depth: 1 },
  { ink: 'var(--pink)', x: 1.6, y: 1.8, rx: -7, ry: 9, rz: 1.5, depth: 0.5 },
  { ink: 'var(--violet)', x: 5.8, y: 4.6, rx: 13, ry: 27, rz: 3.5, depth: 1.5 },
];

// One line at every size. Phones use Archivo's condensed width so the four
// letters can stand much taller inside the narrow screen.
const NAME_SIZE =
  'whitespace-nowrap text-[41vw] [font-stretch:62%] tracking-[-0.02em] md:text-[24.4vw] md:[font-stretch:125%] md:tracking-[-0.035em]';

function Name() {
  return 'AMAN';
}

function Plate({ plate, reg, mx, my }) {
  const x = useTransform([reg, mx], ([r, m]) => `${r * (plate.x + m * plate.depth * 1.3)}vw`);
  const y = useTransform([reg, my], ([r, m]) => `${r * (plate.y + m * plate.depth)}vw`);
  const rotateX = useTransform(reg, (r) => r * plate.rx);
  const rotateY = useTransform(reg, (r) => r * plate.ry);
  const rotateZ = useTransform(reg, (r) => r * plate.rz);
  return (
    <motion.div
      aria-hidden="true"
      className={`display absolute inset-0 select-none ${NAME_SIZE}`}
      style={{
        x,
        y,
        rotateX,
        rotateY,
        rotateZ,
        transformPerspective: 1300,
        color: plate.ink,
        mixBlendMode: 'screen',
      }}>
      <Name />
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // 1 = fully out of register, 0 = in register. `intro` throws the plates
  // further apart on load so they settle into their starting spread.
  const intro = useMotionValue(reduced ? 0 : 1);
  useEffect(() => {
    if (reduced) {
      intro.set(0);
      return undefined;
    }
    const controls = animate(intro, 0, { duration: 1.3, delay: 0.15, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [intro, reduced]);

  const target = useTransform([p, intro], ([pv, iv]) =>
    reduced ? 0 : Math.max(0, 1 - pv / 0.5) + iv * 1.6,
  );
  // Under-damped on purpose: the plates carry mass and overshoot into register.
  const reg = useSpring(target, { stiffness: 95, damping: 11, mass: 1 });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const mx = useSpring(pointerX, { stiffness: 60, damping: 16 });
  const my = useSpring(pointerY, { stiffness: 60, damping: 16 });
  useEffect(() => {
    if (reduced) return undefined;
    const onMove = (e) => {
      pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [pointerX, pointerY, reduced]);

  const stamp = useTransform(reg, [0.12, 0.02], [0, 1], { clamp: true });
  const stampScale = useTransform(reg, [0.12, 0.02], [1.5, 1], { clamp: true });
  const floodHeight = useTransform(p, [0.6, 1], ['30vh', '104vh']);
  const slipY = useTransform(p, [0, 1], [0, -44]);
  const slipRotate = useTransform(p, [0, 0.6], [-3, 0]);
  const slipOpacity = useTransform(p, [0.78, 0.95], [1, 0]);
  const cue = useTransform(p, [0, 0.12], [1, 0]);

  return (
    <section ref={ref} id="top" data-plate="0" data-tone="dark" className={reduced ? 'relative' : 'relative h-[230vh]'}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* The violet flood that rises to become the next plate. */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 bg-violet"
          style={{ height: reduced ? '30vh' : floodHeight }}>
          <HalftoneEdge ink="var(--violet)" flip className="absolute inset-x-0 bottom-full" />
        </motion.div>

        <div className="absolute inset-x-0 top-[19vh] flex justify-center md:top-[13vh]">
          <div className="relative w-fit">
            <h1 className={`display outline-type relative text-paper ${NAME_SIZE}`}>
              <Name />
              <span className="sr-only"> Chhetri, full-stack engineer</span>
            </h1>
            {PLATES.map((plate) => (
              <Plate key={plate.ink} plate={plate} reg={reg} mx={mx} my={my} />
            ))}
            <motion.p
              className="mark absolute -top-10 right-0 flex items-center gap-2 whitespace-nowrap border-2 border-paper bg-sheet px-3 py-2 font-bold text-paper md:-bottom-7 md:left-[46%] md:right-auto md:top-auto"
              style={{ opacity: stamp, scale: stampScale, rotate: -5 }}>
              <Check className="h-4 w-4 text-teal" />
              In register
            </motion.p>
          </div>
        </div>

        <HeroView className="pointer-events-none absolute inset-0" />

        <motion.div
          className="absolute bottom-[10vh] left-[max(6vw,28px)] z-10 w-[min(78vw,30rem)] border-2 border-paper bg-sheet p-5 shadow-[10px_10px_0_var(--teal)] md:p-7"
          style={{ y: slipY, rotate: slipRotate, opacity: slipOpacity }}>
          <p className="display text-[clamp(1.5rem,2.7vw,2.5rem)]">Full-stack engineer.</p>
          <p className="mt-4 max-w-[38ch] text-[0.95rem] text-paper/85">
            Six years of shipped web and AI product at Zee, Lepton and Tark. Scroll to pull the plates into register.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#work"
              className="mark inline-flex items-center gap-2 border-2 border-teal bg-teal px-4 py-3 font-bold text-sheet transition-colors duration-200 hover:border-paper hover:bg-paper">
              See the work
              <Arrow className="h-4 w-4 rotate-90" />
            </a>
            <a
              href={RESUME.href}
              download={RESUME.file}
              className="mark inline-flex items-center gap-2 border-2 border-paper px-4 py-3 font-bold text-paper transition-colors duration-200 hover:bg-paper hover:text-sheet">
              Resume
              <Arrow className="h-4 w-4 rotate-90" />
            </a>
          </div>
        </motion.div>

        <motion.p
          aria-hidden="true"
          className="mark absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 md:flex"
          style={{ opacity: cue }}>
          Scroll to register
          <span className="block h-10 w-[2px] origin-top animate-[cue_1.8s_ease-in-out_infinite] bg-paper" />
        </motion.p>
      </div>
    </section>
  );
}
