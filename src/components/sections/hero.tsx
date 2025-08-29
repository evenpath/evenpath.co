'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useChatStore } from '@/hooks/use-chat-store';

const Hero = () => {
  const { setIsOpen, setPrompt } = useChatStore();

  const handleStartConversation = () => {
    setPrompt("I'd like to start my transformation. Where do we begin?");
    setIsOpen(true);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50/30 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-bl from-blue-100/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-emerald-100/30 to-transparent rounded-full blur-3xl"></div>
      </div>
      
      {/* Main hero content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-12 text-center pt-24">
        {/* Main headline with better alignment */}
        <div className="mb-12">
          <h1 className="font-headline text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
            <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent">
              Automate. Optimize.
            </div>
            <div className="text-blue-950">
              Accelerate.
            </div>
          </h1>
        </div>
        
        {/* Gradient divider - centered properly */}
        <div className="w-28 h-1 bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 mx-auto mb-10"></div>
        
        {/* Subheadline with better spacing */}
        <div className="mb-12">
          <h2 className="font-body text-lg sm:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            Transform your business with precision-built AI solutions and intelligent design systems that deliver measurable results
          </h2>
        </div>
        
        {/* Action buttons with improved layout */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button onClick={handleStartConversation} className="group inline-flex items-center justify-center bg-blue-950 text-white px-10 py-4 text-lg font-semibold hover:bg-blue-900 transition-all duration-300 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 min-w-[280px]">
            Start Your Transformation
            <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          <Link href="#services" className="inline-flex items-center justify-center text-gray-700 px-10 py-4 text-lg font-semibold hover:text-blue-950 transition-colors border-2 border-gray-200 rounded-xl hover:border-blue-200 hover:bg-blue-50/50 min-w-[280px]">
            Explore Solutions
          </Link>
        </div>
        
        {/* Fun startup tagline */}
        <div className="text-sm text-gray-500">
            Building the future, one smart solution at a time
        </div>
      </div>
      
      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200/60 to-transparent"></div>
    </section>
  );
};

export default Hero;
