import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import Stats from '@/components/sections/stats';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import WhyEvenPath from '@/components/sections/why-evenpath';
import Testimonials from '@/components/sections/testimonials';
import Cta from '@/components/sections/cta';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <About />
        <Services />
        <WhyEvenPath />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
