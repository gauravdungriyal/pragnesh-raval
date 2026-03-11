import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Calendar, CheckCircle, Sparkles, Quote } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import Booking from './Booking';

const ServicePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const service = servicesData[id];

    // Scroll to top on load
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!service) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-primary text-white p-6">
                <h1 className="text-4xl font-serif mb-4">Service Not Found</h1>
                <Link to="/" className="text-accent-lavender hover:underline flex items-center gap-2">
                    <ArrowLeft size={20} /> Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-neutral-soft min-h-screen pt-24">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 pb-16 items-start">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Compact Back Button */}
                    <button 
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-primary/40 hover:text-primary transition-colors group mb-8"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Go Back</span>
                    </button>

                    <span className="inline-block px-4 py-1 mb-4 text-[10px] font-bold tracking-[0.3em] text-accent-lavender uppercase border border-accent-lavender/20 rounded-full">
                        {service.parentCategory}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-4 leading-tight">
                        {service.title}
                    </h1>
                    
                    <div className="relative mb-8">
                        <Quote className="absolute -top-4 -left-6 w-8 h-8 text-accent-lavender/10" />
                        <p className="text-xl md:text-2xl font-serif italic text-primary/80 leading-relaxed pl-4 border-l-2 border-accent-lavender/30">
                            "{service.quote}"
                        </p>
                    </div>

                    <p className="text-lg text-primary/60 leading-relaxed mb-8 max-w-xl">
                        {service.description}
                    </p>

                    <button 
                        onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
                        className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary-light transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 active:scale-95"
                    >
                        <Calendar size={18} />
                        BOOK A SESSION
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative hidden lg:block"
                >
                    <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl relative z-10 bg-primary/5">
                        <img 
                            src={service.image} 
                            alt={service.title} 
                            className="w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-lavender/10 blur-3xl rounded-full -z-10" />
                    <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/5 blur-3xl rounded-full -z-10" />
                </motion.div>
            </section>

            {/* Deep Dive Section */}
            <section className="bg-primary py-24 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-lavender/5 blur-[120px] rounded-full" />
                
                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <Sparkles className="w-12 h-12 text-accent-lavender/40 mx-auto mb-6" />
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Understanding the Journey</h2>
                        <div className="w-24 h-1 bg-accent-lavender/30 mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="bg-white/5 p-10 rounded-[2rem] border border-white/10"
                        >
                            <h3 className="text-2xl font-serif font-bold text-accent-lavender mb-6">The Challenge</h3>
                            <p className="text-white/70 leading-relaxed text-lg italic">
                                "{service.problem}"
                            </p>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white/5 p-10 rounded-[2rem] border border-white/10"
                        >
                            <h3 className="text-2xl font-serif font-bold text-accent-lavender mb-6">Our Approach</h3>
                            <p className="text-white/70 leading-relaxed text-lg">
                                {service.approach}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Steps Section */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Personal Discovery", desc: "A deep-dive session to understand your unique energy and mental blueprints." },
                        { title: "Holistic Intervention", desc: "Tailored combination of ancient wisdom and modern clinical techniques." },
                        { title: "Lasting Integration", desc: "Sustainable practices to ensure your growth becomes your new permanent baseline." }
                    ].map((step, i) => (
                        <div key={i} className="premium-card p-10 flex flex-col items-center text-center group">
                            <div className="w-16 h-16 bg-accent-lavender/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <span className="text-2xl font-serif font-bold text-accent-lavender">{i + 1}</span>
                            </div>
                            <h4 className="text-xl font-bold text-primary mb-4">{step.title}</h4>
                            <p className="text-primary/60 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Booking Integration */}
            <div id="booking">
                <Booking />
            </div>
        </div>
    );
};

export default ServicePage;
