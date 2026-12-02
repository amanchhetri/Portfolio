import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { experiences } from '../constants';
import { useReducedMotionPref } from '../lib/lenisContext';
import { RollerView } from '../three/objects';

// Most recent first.
const ROLES = [...experiences].reverse();
const short = (name) => name.replace(' Enterprises Limited', '');

function Row({ role }) {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 96%', 'start 58%'] });
  // The company name is printed twice; the violet plate slides into register.
  const off = useSpring(useTransform(p, [0, 1], [1, 0]), { stiffness: 140, damping: 13 });
  const gx = useTransform(off, (v) => `${v * 3.2}vw`);
  const gy = useTransform(off, (v) => `${v * 1.2}vw`);
  const ghost = useTransform(off, [0.04, 0], [1, 0], { clamp: true });
  const name = short(role.company_name);

  return (
    <li ref={ref} className="grid items-baseline gap-x-8 gap-y-3 border-t-[3px] border-sheet py-[5vh] md:grid-cols-12">
      <p className="mark font-bold md:col-span-3">{role.date.replace(' - ', ' to ')}</p>
      <div className="min-w-0 md:col-span-9">
        <h3 className="display relative text-[clamp(1.15rem,3.8vw,4.3rem)] [text-wrap:balance]">
          {!reduced && (
            <motion.span aria-hidden="true" className="absolute inset-0 text-violet" style={{ x: gx, y: gy, opacity: ghost }}>
              {name}
            </motion.span>
          )}
          <span className="relative">{name}</span>
        </h3>
        <p className="mt-3 text-[1.05rem] font-semibold">
          {role.title}
          {name !== role.company_name && <span className="font-normal"> · {role.company_name}</span>}
        </p>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      data-plate="3"
      data-tone="light"
      className="relative bg-teal px-[max(6vw,28px)] pb-[16vh] pt-[16vh] text-sheet">
      <h2 className="display text-[clamp(2.4rem,8.6vw,10rem)]">Experience</h2>

      <ol className="mt-[9vh] pr-[21vw] md:pr-[18vw]">
        {ROLES.map((role) => (
          <Row key={role.company_name} role={role} />
        ))}
      </ol>

      {/* An ink roller rides down the sheet as you scroll, laying a violet stripe behind it. */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[2vw] top-0 w-[18vw] [overflow:clip] md:right-[4vw] md:w-[13vw]">
        <div className="sticky top-[24vh] h-[36vh]">
          <div className="absolute bottom-1/2 left-[11%] right-[11%] h-[600vh] bg-violet" />
          <RollerView className="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
