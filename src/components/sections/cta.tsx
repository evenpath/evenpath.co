'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

const Cta = () => {
  return (
    <section id="contact" className="py-48 bg-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="max-w-6xl">
          <h2 className="text-6xl sm:text-7xl font-extralight mb-16 text-blue-950 leading-[0.9] tracking-tight">
            Ready to even out your<br />business challenges?
          </h2>
          <p className="text-2xl text-blue-800/70 font-extralight mb-24 max-w-4xl leading-relaxed">
            Contact us to discuss how EvenPath can automate and design your success
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for your inquiry. We will be in touch within 24 hours.'); }} className="space-y-12">
              <div>
                <label htmlFor="name" className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">NAME</label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">EMAIL</label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">COMPANY</label>
                <input
                  id="company"
                  type="text"
                  className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">MESSAGE</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors resize-none"
                ></textarea>
              </div>
              <Button type="submit" className="group inline-flex items-center bg-blue-950 text-white px-16 py-8 text-xl font-light tracking-wide hover:bg-blue-900 transition-all duration-300">
                SUBMIT INQUIRY
                <ArrowRight className="ml-4 group-hover:translate-x-1 transition-transform" size={24} />
              </Button>
            </form>
            
            <div className="lg:pl-16 space-y-16">
              <div>
                <h3 className="text-sm text-blue-800/50 mb-4 tracking-widest font-light">EMAIL</h3>
                <p className="text-2xl text-blue-950 font-extralight">info@evenpath.co</p>
              </div>
              <div>
                <h3 className="text-sm text-blue-800/50 mb-4 tracking-widest font-light">PHONE</h3>
                <p className="text-2xl text-blue-950 font-extralight">(123) 456-7890</p>
              </div>
              <div>
                <h3 className="text-sm text-blue-800/50 mb-6 tracking-widest font-light">FOLLOW</h3>
                <div className="flex space-x-8">
                  <Link href="#" className="text-blue-800/50 hover:text-blue-950 transition-colors">
                    <Linkedin size={28} />
                  </Link>
                  <Link href="#" className="text-blue-800/50 hover:text-blue-950 transition-colors">
                    <Twitter size={28} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
