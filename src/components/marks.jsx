import { cn } from '../lib/cn';

// Registration target: the cross-in-circle printers use to line plates up.
export function Target({ className }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="9" />
      <path d="M16 0v32M0 16h32" />
    </svg>
  );
}

export function Arrow({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" className={className} aria-hidden="true">
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export function Check({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" className={className} aria-hidden="true">
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

// Crop marks at the four corners of the nearest positioned ancestor.
export function Crop({ size = 18, gap = 8, className }) {
  const base = 'pointer-events-none absolute border-current';
  const s = { width: size, height: size };
  const o = -(size + gap);
  return (
    <span aria-hidden="true" className={className}>
      <span className={cn(base, 'border-b-2 border-r-2')} style={{ ...s, left: o, top: o }} />
      <span className={cn(base, 'border-b-2 border-l-2')} style={{ ...s, right: o, top: o }} />
      <span className={cn(base, 'border-r-2 border-t-2')} style={{ ...s, left: o, bottom: o }} />
      <span className={cn(base, 'border-l-2 border-t-2')} style={{ ...s, right: o, bottom: o }} />
    </span>
  );
}

const EDGE_ROWS = ['96%', '76%', '58%', '40%', '24%'];

// A flood of ink breaking up into halftone dots. `ink` is the colour that
// fades out; the element behind shows through. `flip` puts the solid side at
// the bottom.
export function HalftoneEdge({ ink, flip = false, className }) {
  const rows = flip ? [...EDGE_ROWS].reverse() : EDGE_ROWS;
  return (
    <div aria-hidden="true" className={cn('pointer-events-none w-full', className)}>
      {rows.map((r) => (
        <div key={r} className="halftone h-[14px] w-full" style={{ '--dot': ink, '--r': r, '--cell': '14px' }} />
      ))}
    </div>
  );
}

// The faint dot screen of the black stock itself.
export function Stock() {
  return (
    <div
      aria-hidden="true"
      className="halftone pointer-events-none absolute inset-0 opacity-[0.07]"
      style={{ '--dot': 'var(--paper)', '--cell': '14px', '--r': '16%' }}
    />
  );
}
