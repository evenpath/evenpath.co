import { Cpu, Layers } from 'lucide-react';

const Services = () => {
  const aiServices = [
    {
      title: 'CUSTOM AI BOTS & CHAT SYSTEMS',
      description: 'Build intelligent assistants that handle customer inquiries, internal support, and complex user interactions.',
    },
    {
      title: 'PROCESS AUTOMATION',
      description: 'Use machine learning to streamline operations in finance, HR, supply chain, and business processes.',
    },
    {
      title: 'DATA-DRIVEN INSIGHTS',
      description: 'Implement AI analytics for real-time decision-making and predictive modeling capabilities.',
    },
  ];

  const uxServices = [
    {
      title: 'USER RESEARCH & PROTOTYPING',
      description: 'Leverage AI tools for rapid iteration cycles and comprehensive user behavior analysis.',
    },
    {
      title: 'INTERFACE DESIGN',
      description: 'Craft responsive, accessible design systems for web, mobile, and enterprise applications.',
    },
    {
      title: 'EXPERIENCE OPTIMIZATION',
      description: 'A/B testing, conversion optimization, and AI-driven personalization to maximize engagement.',
    },
  ];

  return (
    <section id="services" className="py-32 bg-slate-50">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="mb-24">
          <h2 className="font-headline text-5xl sm:text-6xl font-bold mb-8 text-blue-950 leading-tight tracking-tight max-w-5xl">
            Comprehensive solutions at the intersection of 
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent"> AI and design</span>
          </h2>
          <p className="font-body text-xl text-gray-600 max-w-4xl leading-relaxed">
            Transform your business with our integrated approach to artificial intelligence and user experience
          </p>
        </div>

        <div className="mb-32">
          <div className="border-t border-slate-200 pt-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-12">
              <h3 className="font-headline text-3xl font-bold text-blue-950 tracking-tight mb-6 lg:mb-0">AI-Powered Automation Solutions</h3>
              <Cpu className="text-gray-400" size={36} />
            </div>
            <div className="max-w-5xl mb-12">
              <p className="font-body text-xl text-gray-600 leading-relaxed">
                Harness the power of artificial intelligence to automate repetitive tasks, predict outcomes, and optimize workflows across your entire organization
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {aiServices.map((service, index) => (
                <div key={index} className="space-y-4">
                  <h4 className="font-headline text-lg font-semibold text-blue-950 tracking-wide">{service.title}</h4>
                  <p className="font-body text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="border-t border-slate-200 pt-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-12">
              <h3 className="font-headline text-3xl font-bold text-blue-950 tracking-tight mb-6 lg:mb-0">UI/UX Consulting</h3>
              <Layers className="text-gray-400" size={36} />
            </div>
            <div className="max-w-5xl mb-12">
              <p className="font-body text-xl text-gray-600 leading-relaxed">
                Create intuitive, user-centered designs that delight and convert. Our AI-enhanced approach ensures designs are not just beautiful but intelligently optimized
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {uxServices.map((service, index) => (
                <div key={index} className="space-y-4">
                  <h4 className="font-headline text-lg font-semibold text-blue-950 tracking-wide">{service.title}</h4>
                  <p className="font-body text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
