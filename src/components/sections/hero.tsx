import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/1800/1000"
          alt="Abstract digital pathway"
          data-ai-hint="abstract digital pathway"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      </div>
      <div className="relative z-10 container px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-headline tracking-tight">
          Pave Your Path to Innovation with AI-Powered Solutions
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-neutral-200">
          At EvenPath, we blend cutting-edge AI automation with expert UI/UX
          design to streamline your business and elevate user experiences.
          Let&apos;s build a smoother future together.
        </p>
        <div className="mt-10">
          <Button size="lg" asChild>
            <Link href="#contact">Get Started Today</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
