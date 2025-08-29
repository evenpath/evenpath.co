'use client';

const Testimonials = () => {
    return (
        <section className="py-32 bg-slate-50">
            <div className="max-w-8xl mx-auto px-8 lg:px-12">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center">
                        <h2 className="font-headline text-4xl sm:text-5xl font-bold text-blue-950 mb-8">Our Vision</h2>
                        <blockquote className="font-body text-2xl sm:text-3xl text-gray-700 leading-relaxed mb-8">
                            &quot;We believe every business deserves access to intelligent automation and beautiful design - 
                            not just the Fortune 500s.&quot;
                        </blockquote>
                        <cite className="font-body text-lg text-gray-600 font-semibold not-italic">
                            — The EvenPath Team
                        </cite>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonials;
