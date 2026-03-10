import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState(null);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const serviceData = [
        {
            title: "Mental Wellness",
            items: ["Addiction", "Anxiety", "Depression", "Fear/Phobia", "Stress"]
        },
        {
            title: "Mental Strength",
            items: ["Meditation", "Manifestation", "Reiki", "Hypnotherapy", "Self-Development & Skills"]
        },
        {
            title: "Relationship",
            items: ["Relationship With Rest", "Relationship With You"]
        },
        {
            title: "Other Services",
            items: ["Tarot", "Signature Analysis", "Numerology", "NLP", "PLR"]
        }
    ];

    const navLinks = [
        { name: 'Home', href: '#home' },
    ];

    const otherLinks = [
        { name: 'About', href: '#about' },
        { name: 'Process', href: '#process' },
        { name: 'Testimonials', href: '#testimonials' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
                isScrolled ? 'glass py-3 shadow-sm bg-white/90' : 'bg-transparent'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-serif font-bold tracking-tight text-primary">
                        Pragnesh Raval
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-primary/80 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                    {/* Services Multi-level Menu */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsServicesOpen(true)}
                        onMouseLeave={() => {
                            setIsServicesOpen(false);
                            setActiveCategory(null);
                        }}
                    >
                        <button className="flex items-center gap-1 text-sm font-medium text-primary/80 hover:text-primary transition-colors group py-4">
                            Services
                            <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", isServicesOpen && "rotate-180")} />
                            <div className={cn(
                                "absolute bottom-2 left-0 w-full h-0.5 bg-primary transform origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100",
                                isServicesOpen && "scale-x-100"
                            )} />
                        </button>

                        <AnimatePresence>
                            {isServicesOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute top-full left-0 bg-white shadow-2xl border-t-2 border-primary min-w-[220px]"
                                >
                                    <div className="flex relative">
                                        {/* Level 1: Categories */}
                                        <div className="w-full">
                                            {serviceData.map((cat, idx) => (
                                                <div
                                                    key={idx}
                                                    className={cn(
                                                        "flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-neutral-50 transition-colors border-b border-neutral-100 last:border-0",
                                                        activeCategory === idx && "bg-neutral-50"
                                                    )}
                                                    onMouseEnter={() => setActiveCategory(idx)}
                                                >
                                                    <span className="text-sm font-semibold text-primary">{cat.title}</span>
                                                    <ChevronRight className="w-4 h-4 text-primary" />
                                                </div>
                                            ))}
                                        </div>

                                        {/* Level 2: Sub-items */}
                                        <AnimatePresence mode="wait">
                                            {activeCategory !== null && (
                                                <motion.div
                                                    key={activeCategory}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                    className="absolute left-full top-0 bg-white shadow-2xl border-l border-neutral-100 min-w-[200px]"
                                                >
                                                    {serviceData[activeCategory].items.map((item, idx) => (
                                                        <a
                                                            key={idx}
                                                            href="#services"
                                                            className="block px-6 py-4 text-sm text-primary hover:bg-neutral-50 transition-colors border-b border-neutral-100 last:border-0 whitespace-nowrap"
                                                            onClick={() => {
                                                                setIsServicesOpen(false);
                                                                setActiveCategory(null);
                                                            }}
                                                        >
                                                            {item}
                                                        </a>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {otherLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-primary/80 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#booking"
                        className="px-6 py-2.5 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-light transition-all hover:shadow-lg active:scale-95"
                    >
                        Book a Session
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-primary"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-neutral-100 p-6 flex flex-col gap-4 overflow-hidden"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-primary"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}

                        {/* Simple accordion for mobile services */}
                        <div className="space-y-2">
                            <p className="text-lg font-bold text-primary">Services</p>
                            {serviceData.map((cat, idx) => (
                                <div key={idx} className="pl-4">
                                    <p className="text-sm font-bold text-primary/60 mb-2">{cat.title}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {cat.items.map((item, i) => (
                                            <a key={i} href="#services" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-1 bg-neutral-100 rounded-full text-xs text-primary">{item}</a>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {otherLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-primary"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#booking"
                            className="w-full py-3 bg-primary text-white rounded-xl text-center font-bold"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Book a Session
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
