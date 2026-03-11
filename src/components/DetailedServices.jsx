import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Brain, Heart } from 'lucide-react';
import wellnessImg from '../assets/wellness-brain.png';
import strengthImg from '../assets/strength-brain.png';
import relationshipImg from '../assets/relationship-brain.png';

const ServiceFeature = ({ title, description, items, itemIds, mainId, image, gradient, reverse = false }) => {
    return (
        <section className={`py-24 ${gradient} relative overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div 
                    initial={{ opacity: 0, x: reverse ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className={`${reverse ? 'md:order-2' : ''}`}
                >
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">
                        {title.split(' ')[0]} <span className="text-white/60">{title.split(' ').slice(1).join(' ')}</span>
                    </h2>
                    <p className="text-white/80 text-lg md:text-xl mb-10 leading-relaxed font-light">
                        {description}
                    </p>
                    
                    <div className="flex flex-wrap gap-y-4 gap-x-8 mb-12">
                        {items.map((item, idx) => (
                            <Link 
                                key={idx} 
                                to={`/service/${itemIds[idx]}`}
                                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group/item"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover/item:bg-white/20 group-hover/item:scale-150 transition-transform" />
                                <span className="font-medium tracking-wide text-sm md:text-base">{item}</span>
                            </Link>
                        ))}
                    </div>

                    <Link 
                        to={`/service/${mainId}`}
                        className="inline-flex items-center gap-2 px-8 py-3 bg-white text-primary font-bold tracking-widest text-xs uppercase rounded-full hover:bg-accent-lavender hover:text-white transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                        KNOW MORE
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative"
                >
                    <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
                        <img src={image} alt={title} className="w-full h-auto" />
                    </div>
                    {/* Decorative glow */}
                    <div className="absolute inset-0 bg-white/5 blur-[100px] -z-10 rounded-full scale-110" />
                </motion.div>
            </div>
        </section>
    );
};

const DetailedServices = () => {
    const services = [
        {
            mainId: "anxiety",
            title: "Mental Wellness",
            description: "Mental wellness does not imply just being happy in your life its more of free from depression, anxiety, fear/phobia, stress or other mental illness. It's about being able to manage well in the good as well as in the bad times. Life throws us into different situations every day. When you are in a good mental health state, you are more likely to perform well and enjoy day-to-day life.",
            items: ["Fear/Phobia", "Anxiety", "Addiction", "Depression", "Stress"],
            itemIds: ["fear-phobia", "anxiety", "addiction", "depression", "stress"],
            image: wellnessImg,
            gradient: "bg-gradient-to-br from-[#1a3a5a] to-[#0d1b2a]"
        },
        {
            mainId: "meditation",
            title: "Mental Strength",
            description: "Apart from being physically fit the biggest strength in todays competitive world is to be mentally fit. The core of Mental Strength are emotions, confidence & behaviour. With ancient meditation and modern therapy we help you increase your belief system and strengthen your Mental fitness to transform you in the best version of yourself.",
            items: ["Meditation", "Manifestation", "Reiki", "Self-Development & Skills", "Hypnotherapy"],
            itemIds: ["meditation", "manifestation", "reiki", "self-development", "hypnotherapy"],
            image: strengthImg,
            gradient: "bg-gradient-to-br from-[#4a1a4a] to-[#2a0d2a]",
            reverse: true
        },
        {
            mainId: "relationship-you",
            title: "Relationship",
            description: "Happy Relationship is like a fuel to Mental wellness, research shows that empathy, love and care given in a relationship transforms the life of individuals. Not everybody is luck to have succeed in making strong relationship, but you are not alone, we listen to you and your concerns. With us you will be able to share what nobody is listening.",
            items: ["Relationship with You", "Relationship with Rest of the World"],
            itemIds: ["relationship-you", "relationship-world"],
            image: relationshipImg,
            gradient: "bg-gradient-to-br from-[#0d1b2a] to-[#000000]"
        }
    ];

    return (
        <div id="detailed-services">
            {services.map((service, idx) => (
                <ServiceFeature key={idx} {...service} />
            ))}
        </div>
    );
};

export default DetailedServices;
