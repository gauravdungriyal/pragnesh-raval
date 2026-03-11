import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, Instagram, Facebook, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState(null);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getHref = (id) => {
        if (pathname === '/') return `#${id}`;
        return `/#${id}`;
    };

    const serviceData = [
        {
            title: "Mental Wellness",
            items: [
                { name: "Addiction", id: "addiction" },
                { name: "Anxiety", id: "anxiety" },
                { name: "Depression", id: "depression" },
                { name: "Fear/Phobia", id: "fear-phobia" },
                { name: "Stress", id: "stress" }
            ]
        },
        {
            title: "Mental Strength",
            items: [
                { name: "Meditation", id: "meditation" },
                { name: "Manifestation", id: "manifestation" },
                { name: "Reiki", id: "reiki" },
                { name: "Hypnotherapy", id: "hypnotherapy" },
                { name: "Self-Development & Skills", id: "self-development" }
            ]
        },
        {
            title: "Relationship",
            items: [
                { name: "Relationship with You", id: "relationship-you" },
                { name: "Relationship with Rest of the World", id: "relationship-world" }
            ]
        },
        {
            title: "Other Services",
            items: [
                { name: "Tarot", id: "tarot" },
                { name: "Signature Analysis", id: "signature-analysis" },
                { name: "Numerology", id: "numerology" },
                { name: "NLP", id: "nlp" },
                { name: "PLR", id: "plr" }
            ]
        }
    ];

    const navLinks = [
        { name: 'Home', href: '/' },
    ];

    const otherLinks = [
        { name: 'About', id: 'about' },
        { name: 'Process', id: 'process' },
        { name: 'Testimonials', id: 'testimonials' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
                isScrolled ? 'glass py-3 shadow-sm bg-white/90' : 'bg-transparent'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl font-serif font-bold tracking-tight text-primary">
                        Pragnesh Raval
                    </span>
                </Link>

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
                                                        <Link
                                                            key={idx}
                                                            to={`/service/${item.id}`}
                                                            className="block px-6 py-4 text-sm text-primary hover:bg-neutral-50 transition-colors border-b border-neutral-100 last:border-0 whitespace-nowrap"
                                                            onClick={() => {
                                                                setIsServicesOpen(false);
                                                                setActiveCategory(null);
                                                            }}
                                                        >
                                                            {item.name}
                                                        </Link>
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
                            href={getHref(link.id)}
                            className="text-sm font-medium text-primary/80 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href={getHref("booking")}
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
                            <Link
                                key={link.name}
                                to={link.href}
                                className="text-lg font-medium text-primary"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Simple accordion for mobile services */}
                        <div className="space-y-2">
                            <p className="text-lg font-bold text-primary">Services</p>
                            {serviceData.map((cat, idx) => (
                                <div key={idx} className="pl-4">
                                    <p className="text-sm font-bold text-primary/60 mb-2">{cat.title}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {cat.items.map((item, i) => (
                                            <Link 
                                                key={i} 
                                                to={`/service/${item.id}`} 
                                                onClick={() => setIsMobileMenuOpen(false)} 
                                                className="px-3 py-1 bg-neutral-100 rounded-full text-xs text-primary"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {otherLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={getHref(link.id)}
                                className="text-lg font-medium text-primary"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to={getHref("booking")}
                            className="w-full py-3 bg-primary text-white rounded-xl text-center font-bold"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Book a Session
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
