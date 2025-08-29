
import About from '@/components/sections/about';
import Cta from '@/components/sections/cta';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Stats from '@/components/sections/stats';
import Testimonials from '@/components/sections/testimonials';
import WhyEvenPath from '@/components/sections/why-evenpath';
import ContextualQuestion from '@/components/contextual-question';

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="relative">
        <Stats />
        <ContextualQuestion question="What do these stats mean for my business?" />
      </div>
      <div className="relative">
        <About />
        <ContextualQuestion question="What's the founding story of EvenPath?" />
      </div>
      <div className="relative">
        <Services />
        <ContextualQuestion question="Which service is right for a company like mine?" />
      </div>
      <div className="relative">
        <WhyEvenPath />
        <ContextualQuestion question="How do you ensure ethical AI practices?" />
      </div>
      <Testimonials />
      <Cta />
    </main>
  );
}
