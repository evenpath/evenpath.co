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
    <section id="services" className="py-48 bg-slate-50">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="mb-32">
          <h2 className="text-6xl sm:text-7xl font-extralight mb-12 text-blue-950 leading-[0.9] tracking-tight max-w-5xl">
            Comprehensive solutions at the intersection of AI and design
          </h2>
          <p className="text-2xl text-blue-800/70 font-extralight max-w-4xl leading-relaxed">
            Transform your business with our integrated approach to artificial intelligence and user experience
          </p>
        </div>

        <div className="mb-48">
          <div className="border-t border-slate-200 pt-16">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-16">
              <div className="flex items-center mb-8 lg:mb-0">
                <div className="w-2 h-2 bg-blue-950 rounded-full mr-6"></div>
                <h3 className="text-4xl font-extralight text-blue-950 tracking-tight">AI-Powered Automation Solutions</h3>
              </div>
              <Cpu className="text-blue-800/50" size={48} />
            </div>
            <div className="max-w-5xl mb-16">
              <p className="text-2xl text-blue-800/80 font-extralight leading-relaxed">
                Harness the power of artificial intelligence to automate repetitive tasks, predict outcomes, and optimize workflows across your entire organization
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {aiServices.map((service, index) => (
                <div key={index} className="space-y-6">
                  <h4 className="text-xl font-light text-blue-950 tracking-wide">{service.title}</h4>
                  <p className="text-blue-800/70 font-extralight leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="border-t border-slate-200 pt-16">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-16">
              <div className="flex items-center mb-8 lg:mb-0">
                <div className="w-2 h-2 bg-blue-950 rounded-full mr-6"></div>
                <h3 className="text-4xl font-extralight text-blue-950 tracking-tight">UI/UX Consulting</h3>
              </div>
              <Layers className="text-blue-800/50" size={48} />
            </div>
            <div className="max-w-5xl mb-16">
              <p className="text-2xl text-blue-800/80 font-extralight leading-relaxed">
                Create intuitive, user-centered designs that delight and convert. Our AI-enhanced approach ensures designs are not just beautiful but intelligently optimized
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {uxServices.map((service, index) => (
                <div key={index} className="space-y-6">
                  <h4 className="text-xl font-light text-blue-950 tracking-wide">{service.title}</h4>
                  <p className="text-blue-800/70 font-extralight leading-relaxed">{service.description}</p>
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
