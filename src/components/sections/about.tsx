const About = () => {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="max-w-6xl">
          <h2 className="font-headline text-6xl sm:text-7xl font-bold mb-16 text-blue-950 leading-tight tracking-tight">
            Welcome to<br />
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent">
              EvenPath
            </span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-8 text-xl leading-relaxed font-body text-gray-700">
              <p>
                We're a fresh AI consulting startup with big dreams and even bigger ambitions. Founded on the belief that technology should make life easier, not more complicated.
              </p>
              <p>
                Our team brings battle-tested expertise from Fortune 500 companies, top-tier investment banks, leading consulting firms, and high-growth YC-backed startups - all united by one mission: helping businesses thrive with smart automation and exceptional user experiences.
              </p>
            </div>
            <div className="space-y-8 text-xl leading-relaxed font-body text-gray-700">
              <p>
                Sure, we're new, but that means we're hungry, agile, and ready to move fast. We bring fresh perspectives and cutting-edge solutions without the bureaucracy of big consulting firms.
              </p>
              <p>
                Whether you're a scrappy startup like us or an established company ready to innovate, we're here to smooth out those bumps in your digital journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
