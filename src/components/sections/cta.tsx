// This component is no longer used in the main page as per user request.
// The chat widget is the primary method of contact.

import { ArrowRight, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { ContactForm } from '../contact-form';

const Cta = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="max-w-6xl">
          <h2 className="font-headline text-5xl sm:text-6xl font-bold mb-12 text-blue-950 leading-tight tracking-tight">
            Ready to even out your<br />
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent">
              business challenges?
            </span>
          </h2>
          <p className="font-body text-xl text-gray-600 mb-20 max-w-4xl leading-relaxed">
            Contact us to discuss how EvenPath can automate and design your success
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <ContactForm />
            
            <div className="lg:pl-12 space-y-12">
              <div>
                <h3 className="text-sm text-gray-500 mb-3 tracking-wider font-semibold">EMAIL</h3>
                <p className="text-xl text-blue-950 font-semibold">core@evenpath.co</p>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 mb-3 tracking-wider font-semibold">PHONE</h3>
                <p className="text-xl text-blue-950 font-semibold">(+91) 8300063993</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
