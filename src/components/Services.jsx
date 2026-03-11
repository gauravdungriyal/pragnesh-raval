import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Brain,
    ShieldAlert,
    Sparkles,
    HeartHandshake,
    Compass,
    ArrowUpRight
} from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, colorClass, id }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="premium-card p-8 flex flex-col h-full"
    >
        <div className={`w-14 h-14 ${colorClass} rounded-2xl flex items-center justify-center mb-6`}>
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-primary mb-4">{title}</h3>
        <p className="text-primary/70 mb-8 flex-grow leading-relaxed">
            {description}
        </p>
        <Link
            to={`/service/${id}`}
            className="flex items-center gap-2 text-primary font-bold tracking-widest text-xs uppercase group/btn"
        >
            KNOW MORE
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
        </Link>
    </motion.div>
);

const Services = () => {
    const categories = [
        {
            icon: Brain,
            title: "Mental Wellness",
            description: "Alleviate suffering from anxiety, depression, and addiction through mindful intervention.",
            colorClass: "bg-indigo-50",
            id: "anxiety"
        },
        {
            icon: Sparkles,
            title: "Mental Strength",
            description: "Build resilience and focus using manifestation, meditation, and hypnotherapy.",
            colorClass: "bg-purple-50",
            id: "meditation"
        },
        {
            icon: HeartHandshake,
            title: "Relationship",
            description: "Mend and strengthen your bonds with yourself and the world around you.",
            colorClass: "bg-pink-50",
            id: "relationship-you"
        },
        {
            icon: Compass,
            title: "Spiritual Growth",
            description: "Explore deeper dimensions of purpose through Tarot, NLP, and PLR guidance.",
            colorClass: "bg-amber-50",
            id: "tarot"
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
