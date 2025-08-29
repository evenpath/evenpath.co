import { ArrowRight, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { ContactForm } from '../contact-form';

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
            <ContactForm />
            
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
