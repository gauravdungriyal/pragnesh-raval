import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // Added Link import
import { 
    LayoutGrid, 
    Hash, 
    PenTool, 
    Cpu, 
    RotateCcw,
    ArrowRight
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const OtherServices = () => {
    const services = [
        {
            title: "Tarot",
            description: "Explore your future through the cards. Discover what tomorrow holds by quizzing the sullen marble.",
            icon: "/icons/tarot-card-1.png",
            color: "rgba(99, 102, 241, 0.15)", // Indigo
            id: "tarot" // Added ID
        },
        {
            title: "Numerology",
            description: "Build your number divination, get advice and solutions from modern mental health monk.",
            icon: "/icons/numerology-1.png",
            color: "rgba(168, 85, 247, 0.15)" // Purple
        },
        {
            title: "Signature Analysis",
            description: "Identify, define and understand yourself in a better way through signature analysis service.",
            icon: "/icons/signature-analysis-1.png",
            color: "rgba(236, 72, 153, 0.15)" // Pink
        },
        {
            title: "NLP",
            description: "Meet modern mental health monk, the leader in neuro-linguistic programming, who can help you develop a range of emotional intelligence.",
            icon: "/icons/nlp-neurolinguistic-programation-1.png",
            color: "rgba(59, 130, 246, 0.15)" // Blue
        },
        {
            title: "PLR",
            description: "Leave your sadness, trauma and resentment from your last life behind. Get the service of PLR from best and wise modern mental health monk.",
            icon: "/icons/plr-1.png",
            color: "rgba(20, 184, 166, 0.15)" // Teal
        }
    ];

    return (
        <section className="py-24 bg-primary relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-accent-lavender/20 blur-[120px] rounded-full" />
                <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-purple-500/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        Specialized <span className="text-white/60">Services</span>
                    </motion.h2>
                    <div className="w-24 h-1 bg-accent-lavender/30 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={idx >= 3 ? "lg:col-span-1 md:col-span-1 lg:max-w-md mx-auto w-full" : ""}
                        >
                            <SpotlightCard 
                               className="h-full bg-white/5 border-white/10 hover:border-accent-lavender/50 transition-colors" 
                               spotlightColor="rgba(178, 148, 255, 0.15)"
                            >
                                <div className="p-8 flex flex-col items-center text-center h-full">
                                    <div className="w-20 h-20 mb-6 relative group-hover:scale-110 transition-transform duration-500">
                                        <div className="absolute inset-0 bg-accent-lavender/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <img 
                                            src={service.icon} 
                                            alt={service.title}
                                            className="w-full h-full object-contain relative z-10"
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                                    <p className="text-white/60 leading-relaxed mb-8 flex-grow">
                                        {service.description}
                                    </p>
                                    <div className="mt-auto pt-6 w-full border-t border-white/5">
                                        <Link 
                                            to={`/service/${service.id}`}
                                            className="text-[10px] font-bold tracking-[0.2em] text-accent-lavender uppercase hover:text-white transition-colors"
                                        >
                                            KNOW MORE →
                                        </Link>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OtherServices;
