import { BarChart3, Lock, Target, Workflow } from 'lucide-react';

const WhyEvenPath = () => {
  const whyPoints = [
    { 
      icon: <Target className="text-blue-800/50 mt-2 flex-shrink-0" size={32} />,
      title: 'AI-FIRST MINDSET', 
      description: 'Every solution starts with AI to future-proof your business and maximize competitive advantage.' 
    },
    { 
      icon: <Workflow className="text-blue-800/50 mt-2 flex-shrink-0" size={32} />,
      title: 'SEAMLESS INTEGRATION', 
      description: 'Our automations and designs work flawlessly with your existing systems and workflows.' 
    },
    { 
      icon: <Lock className="text-blue-800/50 mt-2 flex-shrink-0" size={32} />,
      title: 'ETHICAL & SECURE', 
      description: 'Committed to responsible AI practices, data privacy, and unbiased algorithm development.' 
    },
    { 
      icon: <BarChart3 className="text-blue-800/50 mt-2 flex-shrink-0" size={32} />,
      title: 'PROVEN RESULTS', 
      description: 'Clients report faster time-to-market, reduced operational costs, and improved user satisfaction.' 
    },
  ];

  return (
    <section id="why-us" className="py-48 bg-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="mb-32">
          <h2 className="text-6xl sm:text-7xl font-extralight mb-12 text-blue-950 leading-[0.9] tracking-tight max-w-6xl">
            In a world of uneven tech adoption, choose the path that&apos;s even and efficient
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div className="space-y-24">
            {whyPoints.slice(0, 2).map((point, index) => (
              <div key={index} className="flex items-start space-x-8">
                {point.icon}
                <div>
                  <h3 className="text-2xl font-light text-blue-950 mb-6 tracking-wide">{point.title}</h3>
                  <p className="text-xl text-blue-800/80 font-extralight leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-24">
            {whyPoints.slice(2, 4).map((point, index) => (
              <div key={index} className="flex items-start space-x-8">
                {point.icon}
                <div>
                  <h3 className="text-2xl font-light text-blue-950 mb-6 tracking-wide">{point.title}</h3>
                  <p className="text-xl text-blue-800/80 font-extralight leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyEvenPath;
