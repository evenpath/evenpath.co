import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section id="home" className="pt-40 pb-48 bg-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="max-w-7xl">
          <div className="mb-24">
            <h1 className="text-8xl sm:text-9xl lg:text-[12rem] font-extralight mb-8 text-gray-900 leading-[0.85] tracking-tighter">
              Pave Your Path
            </h1>
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-extralight text-gray-900 leading-[0.9] tracking-tight">
              to Innovation
            </h2>
          </div>
          <div className="max-w-4xl">
            <p className="text-3xl sm:text-4xl mb-20 text-gray-500 leading-[1.3] font-extralight tracking-wide">
              AI-powered solutions that streamline your business and elevate user experiences
            </p>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <Button asChild className="group inline-flex items-center bg-gray-900 text-white px-16 py-8 text-xl font-light tracking-wide hover:bg-gray-800 transition-all duration-300">
                <Link href="#contact">
                  GET STARTED TODAY
                  <ArrowRight className="ml-4 group-hover:translate-x-1 transition-transform" size={24} />
                </Link>
              </Button>
              <Button variant="ghost" className="inline-flex items-center text-gray-500 px-16 py-8 text-xl font-light tracking-wide hover:text-gray-900 hover:bg-transparent transition-colors">
                VIEW CASE STUDIES
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
