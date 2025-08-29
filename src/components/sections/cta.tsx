import { ContactForm } from '@/components/contact-form';

const Cta = () => {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold font-headline">
              Ready to even out your business challenges?
            </h2>
            <p className="text-lg text-muted-foreground">
              Contact us to discuss how EvenPath can automate and design your
              success. Fill out the form, and one of our AI strategy consultants will
              get in touch with you shortly.
            </p>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
