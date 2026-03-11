import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Link2, Target, Sparkle } from 'lucide-react';

const steps = [
    {
        icon: Eye,
        title: "Observe",
        description: "Identify your mental barriers and recurring patterns through deep self-reflection.",
        color: "text-blue-500",
        bg: "bg-blue-50"
    },
    {
        icon: Link2,
        title: "Connect",
        description: "Schedule your discovery session to realign your inner compass with expert guidance.",
        color: "text-purple-500",
        bg: "bg-purple-50"
    },
    {
        icon: Target,
        title: "Engage",
        description: "Participate in guided sessions combining ancient wisdom and modern psychology.",
        color: "text-indigo-500",
        bg: "bg-indigo-50"
    },
    {
        icon: Sparkle,
        title: "Implement",
        description: "Apply actionable insights to transform your life and achieve emotional sovereignty.",
        color: "text-amber-500",
        bg: "bg-amber-50"
    }
];

const Process = () => {
    return (
        <section id="process" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20 relative">
                    <motion.span 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1 mb-6 text-[10px] font-bold tracking-[0.3em] text-accent-lavender uppercase border border-accent-lavender/20 rounded-full"
                    >
                        Success Framework
                    </motion.span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6 leading-tight">
                        4 Steps <span className="font-light italic text-primary/40">to</span> <br className="hidden md:block" />
                        <span className="text-accent-lavender italic relative inline-block">
                            Change your Life
                            <svg className="absolute -bottom-2 left-0 w-full opacity-60" height="8" viewBox="0 0 100 8" preserveAspectRatio="none">
                                <motion.path 
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    d="M0 7C30 7 70 1 100 1" 
                                    stroke="currentColor" 
                                    strokeWidth="3" 
                                    fill="none" 
                                />
                            </svg>
                        </span>
                    </h2>
                    <p className="text-primary/70 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
                        Close the gap between <span className="font-medium text-primary">where you are today</span> – and <span className="italic text-accent-lavender font-medium">where you want to be.</span>
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-[2.75rem] left-0 w-full h-0.5 bg-neutral-100 -z-10" />

                    <div className="grid md:grid-cols-4 gap-12">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                viewport={{ once: true }}
                                className="text-center group"
                            >
                                <div className={`w-20 h-20 ${step.bg} ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10 border-4 border-white shadow-sm ring-1 ring-neutral-100 group-hover:scale-110 transition-transform duration-300`}>
                                    <step.icon className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3">
                                    <span className="text-neutral-300 mr-2">{idx + 1}.</span>
                                    {step.title}
                                </h3>
                                <p className="text-primary/60 text-sm leading-relaxed px-4">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
