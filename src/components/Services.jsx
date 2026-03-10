import React from 'react';
import { motion } from 'framer-motion';
import {
    Brain,
    ShieldAlert,
    Sparkles,
    HeartHandshake,
    Compass,
    ArrowUpRight
} from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, items, colorClass }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="premium-card p-8 flex flex-col h-full"
    >
        <div className={`w-14 h-14 ${colorClass} rounded-2xl flex items-center justify-center mb-6`}>
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-primary mb-4">{title}</h3>
        <ul className="space-y-3 mb-8 flex-grow">
            {items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-primary/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-lavender" />
                    {item}
                </li>
            ))}
        </ul>
        <button className="flex items-center gap-2 text-primary font-semibold hover:text-accent-lavender transition-colors group">
            Learn More
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
    </motion.div>
);

const Services = () => {
    const categories = [
        {
            title: "Mental Wellness",
            icon: Brain,
            colorClass: "bg-indigo-50",
            items: ["Anxiety", "Depression", "Stress", "Fear & Phobia", "Addiction Recovery"]
        },
        {
            title: "Mental Strength",
            icon: Sparkles,
            colorClass: "bg-purple-50",
            items: ["Meditation", "Manifestation", "Hypnotherapy", "Reiki Healing", "Self-development"]
        },
        {
            title: "Relationship Coaching",
            icon: HeartHandshake,
            colorClass: "bg-pink-50",
            items: ["Relationship with yourself", "Relationship with others"]
        },
        {
            title: "Spiritual Guidance",
            icon: Compass,
            colorClass: "bg-amber-50",
            items: ["Tarot Reading", "Numerology", "NLP Coaching", "Past Life Regression"]
        }
    ];

    return (
        <section id="services" className="py-24 bg-neutral-soft/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-accent-lavender font-semibold tracking-wider uppercase text-sm mb-4 block"
                    >
                        Specialized Guidance
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-primary"
                    >
                        Pathways to Transformation
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <ServiceCard {...cat} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
