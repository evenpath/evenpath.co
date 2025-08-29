
import About from '@/components/sections/about';
import Cta from '@/components/sections/cta';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Stats from '@/components/sections/stats';
import Testimonials from '@/components/sections/testimonials';
import WhyEvenPath from '@/components/sections/why-evenpath';
import SectionObserver from '@/components/section-observer';

const sections = [
  { id: 'about', component: <About />, question: "What's the founding story of EvenPath?" },
  { id: 'services', component: <Services />, question: "Which service is right for a company like mine?" },
  { id: 'why-evenpath', component: <WhyEvenPath />, question: "How do you ensure ethical AI practices?" },
  { id: 'stats', component: <Stats />, question: "What do these stats mean for my business?" },
]

export default function Home() {
  return (
    <main>
      <Hero />
      {sections.map(({id, component, question}) => (
        <SectionObserver key={id} sectionId={id} question={question}>
          {component}
        </SectionObserver>
      ))}
      <Testimonials />
      {/* <Cta /> CTA is removed as per user request to use chat as primary contact */}
    </main>
  );
}
