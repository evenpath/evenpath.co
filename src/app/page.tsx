
import About from '@/components/sections/about';
import Cta from '@/components/sections/cta';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Stats from '@/components/sections/stats';
import Testimonials from '@/components/sections/testimonials';
import WhyEvenPath from '@/components/sections/why-evenpath';

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <About />
      <Services />
      <WhyEvenPath />
      <Testimonials />
      <Cta />
    </main>
  );
}
