const About = () => {
  return (
    <section id="about" className="py-48 bg-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12">
        <div className="max-w-6xl">
          <h2 className="text-7xl sm:text-8xl font-extralight mb-20 text-blue-950 leading-[0.9] tracking-tight">
            Welcome to<br />EvenPath
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="space-y-12 text-2xl leading-relaxed font-extralight text-blue-800/80">
              <p>
                Your partner in navigating the digital landscape with intelligence and precision. Founded on the principle that technology should simplify, not complicate.
              </p>
              <p>
                We specialize in AI-first strategies that drive efficiency and growth for organizations ready to lead their industries.
              </p>
            </div>
            <div className="space-y-12 text-2xl leading-relaxed font-extralight text-blue-800/80">
              <p>
                Our team of AI experts, designers, and consultants brings years of experience from top tech firms, ensuring every project is tailored to your unique needs.
              </p>
              <p>
                Whether you&apos;re a startup scaling up or an enterprise optimizing operations, EvenPath smooths the way forward.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
