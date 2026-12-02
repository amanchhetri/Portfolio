import { LenisProvider } from './lib/lenisContext';
import PressCanvas from './three/PressCanvas';
import PressFrame from './components/PressFrame';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  return (
    <LenisProvider>
      <a
        href="#work"
        className="mark fixed left-4 top-4 z-50 -translate-y-24 bg-paper px-4 py-3 font-bold text-sheet focus:translate-y-0">
        Skip to work
      </a>
      <PressFrame />
      <PressCanvas />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </LenisProvider>
  );
}
