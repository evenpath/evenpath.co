import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Workflow, BarChartBig, FilePen, Palette, GitCompareArrows } from 'lucide-react';

const Services = () => {
  const aiServices = [
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'Custom AI Bots & Chat Systems',
      description: 'Build intelligent assistants that handle customer inquiries, internal support, and more.',
    },
    {
      icon: <Workflow className="h-8 w-8 text-primary" />,
      title: 'Process Automation',
      description: 'Use machine learning to streamline operations in finance, HR, supply chain, and beyond.',
    },
    {
      icon: <BarChartBig className="h-8 w-8 text-primary" />,
      title: 'Data-Driven Insights',
      description: 'Implement AI analytics for real-time decision-making and predictive modeling.',
    },
  ];

  const uxServices = [
    {
      icon: <FilePen className="h-8 w-8 text-primary" />,
      title: 'User Research & Prototyping',
      description: 'Leverage AI tools for rapid iteration and user behavior analysis.',
    },
    {
      icon: <Palette className="h-8 w-8 text-primary" />,
      title: 'Interface Design',
      description: 'Craft responsive, accessible UIs for web, mobile, and apps.',
    },
    {
      icon: <GitCompareArrows className="h-8 w-8 text-primary" />,
      title: 'Experience Optimization',
      description: 'A/B testing, heatmaps, and AI-driven personalization to boost engagement.',
    },
  ];
  
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline">
            Comprehensive Solutions at the Intersection of AI and Design
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            We offer comprehensive solutions at the intersection of AI and design. Explore how we can transform your business.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold font-headline text-primary">AI-Powered Automation</h3>
            <div className="grid gap-6">
              {aiServices.map((service, index) => (
                <Card key={index} className="bg-card hover:bg-secondary/50 transition-colors">
                  <CardHeader className="flex flex-row items-start gap-4">
                    {service.icon}
                    <div className="space-y-1">
                      <CardTitle>{service.title}</CardTitle>
                      <p className="text-muted-foreground text-sm">{service.description}</p>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <h3 className="text-2xl font-bold font-headline text-primary">UI/UX Consulting</h3>
            <div className="grid gap-6">
              {uxServices.map((service, index) => (
                <Card key={index} className="bg-card hover:bg-secondary/50 transition-colors">
                  <CardHeader className="flex flex-row items-start gap-4">
                    {service.icon}
                    <div className="space-y-1">
                      <CardTitle>{service.title}</CardTitle>
                      <p className="text-muted-foreground text-sm">{service.description}</p>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
