import React from 'react';
import { motion } from 'framer-motion';

const CTABanner = () => {
    return (
        <section className="py-20 px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto rounded-[40px] bg-gradient-to-r from-primary to-primary-light p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
            >
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-lavender/10 blur-[80px] rounded-full -mr-20 -mt-20" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-gold/5 blur-[80px] rounded-full -ml-20 -mb-20" />

                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
                        Your transformation begins today.
                    </h2>
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#booking"
                        className="inline-block px-10 py-5 bg-accent-gold text-primary rounded-full text-xl font-bold shadow-xl hover:bg-white transition-all"
                    >
                        Start Your Journey
                    </motion.a>
                </div>
            </motion.div>
        </section>
    );
};

export default CTABanner;
