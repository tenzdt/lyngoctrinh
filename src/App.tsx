import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScroll } from './hooks/useScroll';

export default function App() {
  const isScrolled = useScroll();

  return (
    <div className="page-grain min-h-screen bg-cream text-ink overflow-x-hidden selection:bg-brand selection:text-cream">
      <Header isScrolled={isScrolled} />
      <Hero />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
