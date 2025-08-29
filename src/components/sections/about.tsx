import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, TrendingUp, ShieldCheck } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <Rocket className="h-8 w-8 text-primary" />,
      title: '100+ Successful AI Implementations',
      description: 'Delivering robust AI solutions that drive real results.',
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: '20% Average Efficiency Boost',
      description: 'Streamlining operations for our clients with smart automation.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Certified in AI Ethics & UX',
      description: 'Committed to responsible and user-centered best practices.',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-secondary/50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold font-headline text-primary">
              Welcome to EvenPath
            </h2>
            <p className="text-lg text-foreground/80">
              Your partner in navigating the digital landscape with intelligence
              and precision. Founded on the principle that technology should
              simplify, not complicate, we specialize in AI-first strategies
              that drive efficiency and growth.
            </p>
            <p className="text-foreground/70">
              Our team of AI experts, designers, and consultants brings years of
              experience from top tech firms, ensuring every project is tailored
              to your unique needs. Whether you&apos;re a startup scaling up or
              an enterprise optimizing operations, EvenPath smooths the way
              forward.
            </p>
          </div>
          <div className="grid sm:grid-cols-1 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-background shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  {stat.icon}
                  <CardTitle className="font-headline text-xl">{stat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
