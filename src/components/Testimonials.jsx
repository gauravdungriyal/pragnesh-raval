import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Aarav Sharma",
        role: "Entrepreneur",
        feedback: "Pragnesh's approach to anxiety was life-changing. He doesn't just treat symptoms; he helps you find the root cause through a spiritual lens.",
        rating: 5
    },
    {
        name: "Sneha Kapur",
        role: "Creative Director",
        feedback: "The manifestation and hypnotherapy sessions helped me unlock creative blocks I've had for years. Truly a modern monk.",
        rating: 5
    },
    {
        name: "Rohan Mehta",
        role: "Consultant",
        feedback: "I was skeptical about tarot and numerology, but Pragnesh's insights were incredibly accurate and led to a major career pivot.",
        rating: 5
    }
];

const Testimonials = () => {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((c) => (c + 1) % testimonials.length);
    const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

    return (
        <section id="testimonials" className="py-24 bg-primary text-white overflow-hidden relative">
            {/* Decorative quotes background */}
            <Quote className="absolute top-20 left-20 w-64 h-64 text-white/5 -rotate-12 pointer-events-none" />
            <Quote className="absolute bottom-20 right-20 w-64 h-64 text-white/5 rotate-12 pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                <span className="text-accent-gold font-semibold tracking-wider uppercase text-sm mb-4 block">Success Stories</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16">What My Clients Say</h2>

                <div className="relative min-h-[300px] flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="px-4"
                        >
                            <div className="flex justify-center gap-1 mb-6">
                                {[...Array(testimonials[current].rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                                ))}
                            </div>

                            <p className="text-2xl md:text-3xl font-serif italic mb-8 leading-relaxed">
                                "{testimonials[current].feedback}"
                            </p>

                            <div>
                                <p className="font-bold text-xl">{testimonials[current].name}</p>
                                <p className="text-white/60 text-sm italic">{testimonials[current].role}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex gap-4 mt-12">
                        <button
                            onClick={prev}
                            className="p-3 border border-white/20 rounded-full hover:bg-white/10 transition-colors"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={next}
                            className="p-3 border border-white/20 rounded-full hover:bg-white/10 transition-colors"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
