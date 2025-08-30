import { BrainCircuit, Layers, Target } from 'lucide-react';

const Services = () => {
  const aiServices = [
    {
      title: 'AI STRATEGY CONSULTING',
      description: 'Design enterprise AI roadmaps, technology assessments, and implementation frameworks tailored to your business objectives.',
    },
    {
      title: 'INTELLIGENT WORKFLOW AUTOMATION',
      description: 'Transform complex business processes using AI to eliminate bottlenecks and optimize operational efficiency.',
    },
    {
      title: 'PREDICTIVE ANALYTICS & INSIGHTS',
      description: 'Leverage machine learning for forecasting, risk assessment, and strategic business intelligence.',
    },
  ];

  const productServices = [
    {
        title: 'PRODUCT STRATEGY & ROADMAPPING',
        description: 'Define product vision, prioritize features, and create actionable roadmaps aligned with business goals.',
    },
    {
        title: 'PRODUCT RESEARCH & VALIDATION',
        description: 'Conduct market research, user interviews, and competitive analysis to validate product-market fit.',
    },
    {
        title: 'AGILE PROJECT MANAGEMENT',
        description: 'Lead cross-functional teams through development cycles with proven methodologies and stakeholder alignment.',
    },
  ]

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
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent"> AI, design, and strategy</span>
          </h2>
          <p className="font-body text-xl text-gray-600 max-w-4xl leading-relaxed">
            Transform your business with our integrated approach to artificial intelligence, user experience, and product excellence
          </p>
        </div>

        <div className="mb-32">
          <div className="border-t border-slate-200 pt-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-12">
              <h3 className="font-headline text-3xl font-bold text-blue-950 tracking-tight mb-6 lg:mb-0">AI Strategy & Implementation</h3>
              <BrainCircuit className="text-gray-400" size={36} />
            </div>
            <div className="max-w-5xl mb-12">
              <p className="font-body text-xl text-gray-600 leading-relaxed">
                Develop and execute comprehensive AI strategies that drive real business outcomes through intelligent automation and data-driven decision making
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

        <div className="mb-32">
          <div className="border-t border-slate-200 pt-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-12">
              <h3 className="font-headline text-3xl font-bold text-blue-950 tracking-tight mb-6 lg:mb-0">Product Management & Design</h3>
              <Target className="text-gray-400" size={36} />
            </div>
            <div className="max-w-5xl mb-12">
              <p className="font-body text-xl text-gray-600 leading-relaxed">
                End-to-end product strategy and execution that transforms ideas into market-ready solutions through data-driven product management
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {productServices.map((service, index) => (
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
