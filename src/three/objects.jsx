import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, View } from '@react-three/drei';
import { Color, Vector3 } from 'three';
import { input, INK } from './input';

const VERTEX = `
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

// Lighting is turned into dot size on a fixed screen-space grid, the way a
// halftone plate carries tone: shadow = big dots of ink, highlight = bare base.
const FRAGMENT = `
uniform vec3 uBase;
uniform vec3 uInk;
uniform vec3 uLight;
uniform float uCell;
uniform float uAngle;
varying vec3 vNormal;
void main() {
  float lit = clamp(dot(normalize(vNormal), normalize(uLight)) * 0.5 + 0.5, 0.0, 1.0);
  lit = pow(lit, 1.5);
  float c = cos(uAngle);
  float s = sin(uAngle);
  vec2 p = mat2(c, -s, s, c) * gl_FragCoord.xy / uCell;
  float d = length(fract(p) - 0.5);
  float r = sqrt(1.0 - lit) * 0.74;
  float dotMask = 1.0 - smoothstep(r - 0.07, r, d);
  gl_FragColor = vec4(mix(uBase, uInk, dotMask), 1.0);
  #include <colorspace_fragment>
}`;

function Halftone({ base, ink, cell = 7, angle = 0.52 }) {
  const dpr = useThree((s) => s.viewport.dpr);
  const ref = useRef();
  const uniforms = useMemo(
    () => ({
      uBase: { value: new Color(base) },
      uInk: { value: new Color(ink) },
      uLight: { value: new Vector3(-0.5, 0.8, 0.9) },
      uCell: { value: cell },
      uAngle: { value: angle },
    }),
    [base, ink, cell, angle],
  );

  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    m.uniforms.uCell.value = cell * dpr;
    if (input.reduced) return;
    // The light drifts, so the dots breathe even on shapes that are not turning.
    const t = clock.elapsedTime * 0.35;
    m.uniforms.uLight.value.set(Math.cos(t) * 0.9 - 0.2, 0.75 + Math.sin(t * 0.7) * 0.25, 0.9);
  });

  return (
    <shaderMaterial ref={ref} uniforms={uniforms} vertexShader={VERTEX} fragmentShader={FRAGMENT} />
  );
}

function Camera() {
  return <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />;
}

// Scroll offset in viewport heights, read without subscribing to anything.
const scrolled = () => window.scrollY / Math.max(1, window.innerHeight);

function HeroObjects() {
  const { width: w, height: h } = useThree((s) => s.viewport);
  const group = useRef();
  const ball = useRef();
  const ring = useRef();
  const slab = useRef();
  const narrow = w < h;

  useFrame(({ clock }, dt) => {
    if (!group.current) return;
    const t = input.reduced ? 0 : clock.elapsedTime;
    const s = input.reduced ? 0 : scrolled();
    const k = 1 - Math.pow(0.002, dt);
    group.current.rotation.y += (input.x * 0.18 - group.current.rotation.y) * k;
    group.current.rotation.x += (input.y * 0.1 - group.current.rotation.x) * k;
    // Hold below the name's baseline until the plates have registered, then rise with the flood.
    const rise = Math.max(0, s - (narrow ? 1 : 0.8));
    ball.current.position.y = h * (narrow ? -0.03 : -0.185) + Math.sin(t * 0.8) * 0.04 + rise * h * 0.5;
    ball.current.rotation.z = s * 0.6;
    ring.current.rotation.x = 0.9 + t * 0.35 + s * 2.4;
    ring.current.rotation.y = t * 0.22 + s * 1.2;
    ring.current.position.y = h * (narrow ? 0.385 : 0.31) + rise * h * 0.4;
    // The violet plate stands behind the sphere and sways; it never spins edge-on.
    slab.current.rotation.y = -0.55 + Math.sin(t * 0.4) * 0.18 + s * 0.5;
    slab.current.rotation.x = 0.12 + s * 0.25;
    slab.current.position.y = -h * 0.13 + rise * h * 0.6;
  });

  const R = Math.min(h * 0.19, w * 0.2);
  return (
    <group ref={group}>
      <mesh ref={ball} position={[w * (narrow ? 0.2 : 0.3), h * (narrow ? -0.03 : -0.185), 0.6]}>
        <sphereGeometry args={[narrow ? R * 0.9 : R * 0.94, 64, 64]} />
        <Halftone base={INK.pink} ink={INK.sheet} cell={7} />
      </mesh>
      <mesh ref={ring} position={[-w * (narrow ? 0.3 : 0.44), h * (narrow ? 0.385 : 0.31), -1]}>
        <torusGeometry args={narrow ? [R * 0.3, R * 0.11, 32, 80] : [R * 0.46, R * 0.17, 32, 80]} />
        <Halftone base={INK.teal} ink={INK.sheet} cell={5} angle={1.1} />
      </mesh>
      <mesh ref={slab} visible={!narrow} position={[w * 0.4, -h * 0.13, -1.4]}>
        <boxGeometry args={[R * 1.25, R * 1.7, R * 0.07]} />
        <Halftone base={INK.violet} ink={INK.sheet} cell={6} angle={0.2} />
      </mesh>
    </group>
  );
}

function RingObject() {
  const { width: w, height: h } = useThree((s) => s.viewport);
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = input.reduced ? 0 : clock.elapsedTime;
    const s = input.reduced ? 0 : scrolled();
    ref.current.rotation.x = 0.6 + t * 0.3 + s * 1.6;
    ref.current.rotation.y = t * 0.2 + s * 1.1 + input.x * 0.3;
  });
  const R = Math.min(w, h) * 0.3;
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[R, R * 0.3, 160, 24, 2, 3]} />
      <Halftone base={INK.teal} ink={INK.sheet} cell={5} angle={0.9} />
    </mesh>
  );
}

function RollerObject() {
  const { width: w, height: h } = useThree((s) => s.viewport);
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const s = input.reduced ? 0 : scrolled();
    // The handle swings as the roller travels down the sheet.
    ref.current.rotation.y = Math.sin(s * 2.2) * 0.45 + input.x * 0.15;
    ref.current.rotation.x = 0.25 + Math.cos(s * 2.2) * 0.12;
  });
  const L = Math.min(w * 0.78, h * 1.4);
  const r = L * 0.16;
  return (
    <group ref={ref} rotation={[0.25, 0, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[r, r, L, 64, 1]} />
        <Halftone base={INK.violet} ink={INK.sheet} cell={6} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (L / 2 + r * 0.12), r * 1.1, 0]}>
          <boxGeometry args={[r * 0.18, r * 2.6, r * 0.3]} />
          <Halftone base={INK.paper} ink={INK.sheet} cell={5} angle={1.2} />
        </mesh>
      ))}
      <mesh position={[0, r * 2.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[r * 0.2, r * 0.2, L + r * 0.42, 24, 1]} />
        <Halftone base={INK.paper} ink={INK.sheet} cell={5} angle={1.2} />
      </mesh>
      <mesh position={[0, r * 3.6, 0]}>
        <cylinderGeometry args={[r * 0.3, r * 0.36, r * 2.4, 32, 1]} />
        <Halftone base={INK.pink} ink={INK.sheet} cell={5} angle={0.3} />
      </mesh>
    </group>
  );
}

const BALLS = [
  { base: INK.sheet, ink: INK.teal, at: [0.14, 0.04, 0], size: 0.3, speed: 0.7 },
  { base: INK.violet, ink: INK.paper, at: [-0.26, -0.2, -0.6], size: 0.2, speed: 1.1 },
  { base: INK.paper, ink: INK.sheet, at: [0.3, -0.3, 0.5], size: 0.13, speed: 1.5 },
];

function BallsObject() {
  const { width: w, height: h } = useThree((s) => s.viewport);
  const refs = useRef([]);
  const unit = Math.min(w, h);
  useFrame(({ clock }) => {
    const t = input.reduced ? 0 : clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const b = BALLS[i];
      m.position.x = b.at[0] * w + input.x * 0.12 * (i + 1);
      m.position.y = b.at[1] * h + Math.sin(t * b.speed + i * 2) * unit * 0.03 - input.y * 0.08 * (i + 1);
    });
  });
  return BALLS.map((b, i) => (
    <mesh
      key={i}
      ref={(m) => {
        refs.current[i] = m;
      }}
      position={[b.at[0] * w, b.at[1] * h, b.at[2]]}>
      <sphereGeometry args={[unit * b.size, 64, 64]} />
      <Halftone base={b.base} ink={b.ink} cell={i === 0 ? 8 : 6} angle={0.4 + i * 0.5} />
    </mesh>
  ));
}

// DOM-side handles. Each renders a box in the page; the shared canvas draws
// the scene inside that box.
export function HeroView({ className }) {
  return (
    <View className={className}>
      <Camera />
      <HeroObjects />
    </View>
  );
}

export function RingView({ className }) {
  return (
    <View className={className}>
      <Camera />
      <RingObject />
    </View>
  );
}

export function RollerView({ className }) {
  return (
    <View className={className}>
      <Camera />
      <RollerObject />
    </View>
  );
}

export function BallsView({ className }) {
  return (
    <View className={className}>
      <Camera />
      <BallsObject />
    </View>
  );
}
