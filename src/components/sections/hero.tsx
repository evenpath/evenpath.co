import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Hero = () => {
  return (
    <section id="home" className="py-40 md:py-56 bg-white text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 tracking-tight">
          Understand{' '}
          <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
            Anything
          </span>
        </h1>
        <p className="text-lg md:text-xl mb-12 text-gray-600 max-w-2xl mx-auto">
          Your research and thinking partner, grounded in the information you
          trust, built with the latest Gemini models.
        </p>
        <Button
          asChild
          className="bg-black text-white rounded-full px-8 py-6 text-lg hover:bg-gray-800 transition-colors"
        >
          <Link href="#contact">Try NotebookLM</Link>
        </Button>
      </div>
    </section>
  );
};

export default Hero;
