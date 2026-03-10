import React from 'react';
import { motion } from 'framer-motion';
import pragneshImg from '../assets/pragnesh-raval.png';

const About = () => {
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-xl border border-neutral-100">
                            <img
                                src={pragneshImg}
                                alt="Pragnesh Raval"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -z-10 -top-6 -left-6 w-full h-full border-2 border-accent-gold/20 rounded-3xl" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-accent-lavender font-semibold tracking-wider uppercase text-sm mb-4 block">Meet the Modern Mental Health Monk</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">Pragnesh Raval</h2>

                        <div className="space-y-6 text-primary/70 text-lg leading-relaxed">
                            <p>
                                Hello. I’m <span className="text-primary font-medium">Pragnesh Raval</span>, your Modern Mental Health Monk. I’ve turned around the lives of countless people who, like you, no longer wanted to waste time and money on things that don’t work.
                            </p>
                            <p>
                                My philosophy for achieving success for my clients is simple – if you believe you deserve more I can help you get it whether its life, career, relationship or health.
                            </p>
                            <p>
                                With the use of traditional knowledge of monks and modern technologies of science I help people realise their full human potential. Why on earth would you want to struggle anyway? You’ve nothing to lose except your current dissatisfaction.
                            </p>
                        </div>

                        <div className="mt-12 grid grid-cols-3 gap-6">
                            {[
                                { label: 'Ancient Wisdom', color: 'bg-accent-lavender/10' },
                                { label: 'Science Based', color: 'bg-mental-blue/40' },
                                { label: 'Modern Results', color: 'bg-accent-gold/10' }
                            ].map((item, i) => (
                                <div key={i} className={item.color + " p-4 rounded-2xl text-center"}>
                                    <p className="text-xs font-bold text-primary uppercase tracking-tight">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
