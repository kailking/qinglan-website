import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Sectors from '@/components/Sectors';
import TechHighlights from '@/components/TechHighlights';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TechHighlights />
      <Sectors />
      <Contact />
    </>
  );
}
