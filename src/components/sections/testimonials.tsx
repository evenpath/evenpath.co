'use client';
import { useState, useEffect } from 'react';

const Testimonials = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const testimonialsData = [
        {
            quote: "EvenPath transformed our customer service with AI chatbots—response times down by 40%",
            author: "CEO",
            company: "Tech Startup"
        },
        {
            quote: "Their UI/UX overhaul made our app intuitive and engaging. Highly recommend",
            author: "Product Manager",
            company: "E-Commerce Firm"
        },
        {
            quote: "The AI automation solutions saved us 20 hours per week. Game-changer for our operations",
            author: "Operations Director",
            company: "Manufacturing Corp"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
        }, 8000);
        return () => clearInterval(interval);
    }, [testimonialsData.length]);


    return (
        <section className="py-48 bg-slate-50">
            <div className="max-w-8xl mx-auto px-8 lg:px-12">
                <div className="max-w-6xl">
                    <div className="border-l-4 border-slate-200 pl-16">
                        <blockquote className="text-4xl sm:text-5xl font-extralight text-blue-950 mb-16 leading-[1.2] tracking-tight">
                            &quot;{testimonialsData[currentTestimonial].quote}&quot;
                        </blockquote>
                        <div className="flex items-center justify-between">
                            <cite className="text-xl text-blue-800/70 font-light tracking-wide not-italic">
                                {testimonialsData[currentTestimonial].author}, {testimonialsData[currentTestimonial].company}
                            </cite>
                            <div className="flex space-x-3">
                                {testimonialsData.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentTestimonial(index)}
                                        className={`w-4 h-4 transition-colors rounded-full ${index === currentTestimonial ? 'bg-blue-950' : 'bg-slate-300 hover:bg-slate-400'
                                            }`}
                                        aria-label={`Go to testimonial ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonials;
