import { BarChart3, Lock, Target, Workflow } from 'lucide-react';

const WhyEvenPath = () => {
  const whyPoints = [
    { 
      icon: <Target className="text-blue-600 mt-2 flex-shrink-0" size={28} />,
      title: 'AI-FIRST MINDSET', 
      description: 'Every solution starts with AI to future-proof your business and maximize competitive advantage.' 
    },
    { 
      icon: <Workflow className="text-blue-600 mt-2 flex-shrink-0" size={28} />,
      title: 'SEAMLESS INTEGRATION', 
      description: 'Our automations and designs work flawlessly with your existing systems and workflows.' 
    },
    { 
      icon: <Lock className="text-blue-600 mt-2 flex-shrink-0" size={28} />,
      title: 'ETHICAL & SECURE', 
      description: 'Committed to responsible AI practices, data privacy, and unbiased algorithm development.' 
    },
    { 
      icon: <BarChart3 className="text-blue-600 mt-2 flex-shrink-0" size={28} />,
      title: 'PROVEN RESULTS', 
      description: 'Clients report faster time-to-market, reduced operational costs, and improved user satisfaction.' 
    },
  ];

  return (
    <section id="why-us" className="py-32 bg-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="mb-24">
          <h2 className="font-headline text-5xl sm:text-6xl font-bold mb-8 text-blue-950 leading-tight tracking-tight max-w-6xl">
            In a world of uneven tech adoption, choose the 
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent"> path that's even</span> and efficient
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-16">
            {whyPoints.slice(0, 2).map((point, index) => (
              <div key={index} className="flex items-start space-x-6">
                {point.icon}
                <div>
                  <h3 className="font-headline text-xl font-bold text-blue-950 mb-4 tracking-wide">{point.title}</h3>
                  <p className="font-body text-lg text-gray-600 leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-16">
            {whyPoints.slice(2, 4).map((point, index) => (
              <div key={index} className="flex items-start space-x-6">
                {point.icon}
                <div>
                  <h3 className="font-headline text-xl font-bold text-blue-950 mb-4 tracking-wide">{point.title}</h3>
                  <p className="font-body text-lg text-gray-600 leading-relaxed">{point.description}</p>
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
