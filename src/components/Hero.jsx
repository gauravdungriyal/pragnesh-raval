import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import pragneshImg from '../assets/pragnesh-raval.png';

const heroContent = [
    {
        title: <>Unleash the <span className="italic text-accent-lavender">Best</span> in You</>,
        description: <>With us break all your <span className="text-primary font-medium">mental barriers</span> and achieve the best version of yourself, you are just one step away from the change.</>
    },
    {
        title: <>You deserve to be <span className="italic text-accent-lavender">happy</span></>,
        description: <>Free yourself from self doubts & overcome all your fear, problem, issues with <span className="text-primary font-medium">India's best Modern Mental Health Monk.</span></>
    }
];

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % heroContent.length);
        }, 3500);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-soft">
            {/* Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-accent-lavender/10 blur-[100px] rounded-full"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, -40, 0],
                        y: [0, -20, 0],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] bg-mental-blue/20 blur-[100px] rounded-full"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        y: [0, 50, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
                    className="absolute -bottom-[10%] left-[20%] w-[30%] h-[30%] bg-accent-gold/5 blur-[100px] rounded-full"
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className="max-w-2xl text-center md:text-left min-h-[400px] flex flex-col justify-center">
                    {/* Fixed-height container to prevent layout shift */}
                    <div className="relative h-[280px] sm:h-[240px] md:h-[320px] flex flex-col justify-center">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ 
                                    duration: 0.8, 
                                    ease: [0.4, 0, 0.2, 1] // Premium ease-in-out
                                }}
                                className="absolute inset-0 flex flex-col justify-center"
                            >
                                <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6 leading-[1.1]">
                                    {heroContent[currentIndex].title}
                                </h1>

                                <p className="text-lg md:text-xl text-primary/70 mb-0 leading-relaxed font-light">
                                    {heroContent[currentIndex].description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-10"
                    >
                        <a
                            href="#booking"
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary-light transition-all shadow-md hover:shadow-xl active:scale-95 group"
                        >
                            Book a Session
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#services"
                            className="flex items-center justify-center px-8 py-4 bg-white/50 backdrop-blur-sm border border-primary/10 text-primary rounded-full text-lg font-semibold hover:bg-white transition-all"
                        >
                            Explore Services
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="relative hidden md:block"
                >
                    <div className="w-full aspect-[4/5] bg-white rounded-[40px] overflow-hidden shadow-2xl relative">
                        <img
                            src={pragneshImg}
                            alt="Pragnesh Raval"
                            className="w-full h-full object-contain object-bottom"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent z-10 pointer-events-none" />
                    </div>

                    {/* Decorative floating card */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -bottom-6 -left-12 p-6 glass rounded-2xl shadow-xl z-20 max-w-[200px]"
                    >
                        <p className="text-sm font-medium text-primary italic">"Ancient wisdom for the modern mind."</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
