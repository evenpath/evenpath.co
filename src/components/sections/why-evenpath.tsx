import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { CheckCircle } from 'lucide-react';

const WhyEvenPath = () => {
  const whyPoints = [
    { title: 'AI-First Mindset', description: 'Every solution starts with AI to future-proof your business.' },
    { title: 'Seamless Integration', description: 'We ensure our automations and designs work flawlessly with your existing systems.' },
    { title: 'Ethical & Secure', description: 'Committed to responsible AI practices, data privacy, and unbiased algorithms.' },
    { title: 'Proven Results', description: 'Clients report faster time-to-market, reduced costs, and improved user satisfaction.' },
  ];

  const testimonials = [
    {
      quote: "EvenPath transformed our customer service with AI chatbots—response times down by 40%!",
      author: "CEO, Tech Startup",
    },
    {
      quote: "Their UI/UX overhaul made our app intuitive and engaging. Highly recommend!",
      author: "Product Manager, E-Commerce Firm",
    },
    {
      quote: "The process automation saved us countless hours. A true game-changer for our operations.",
      author: "COO, Finance Company",
    }
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline">
            Why EvenPath?
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            In a world of uneven tech adoption, choose the path that&apos;s even and efficient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {whyPoints.map((point) => (
            <div key={point.title} className="flex flex-col items-center text-center">
              <CheckCircle className="h-10 w-10 text-accent mb-4" />
              <h3 className="text-xl font-bold font-headline">{point.title}</h3>
              <p className="text-muted-foreground mt-2">{point.description}</p>
            </div>
          ))}
        </div>

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="flex flex-col justify-center p-6 text-center h-full">
                        <p className="text-lg font-medium">"{testimonial.quote}"</p>
                        <p className="text-muted-foreground mt-4 font-semibold">— {testimonial.author}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default WhyEvenPath;
