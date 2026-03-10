import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-neutral-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-serif font-bold text-primary mb-6">Pragnesh Raval</h3>
                        <p className="text-primary/60 text-sm leading-relaxed mb-6">
                            Ancient wisdom for the modern mind. Helping you navigate life's challenges with mental clarity and emotional strength.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full border border-neutral-100 flex items-center justify-center text-primary/40 hover:text-primary hover:border-primary transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-primary mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-primary/60 text-sm">
                            {['Home', 'About', 'Services', 'Process', 'Testimonials', 'Book Session'].map((link) => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase().replace(' ', '')}`} className="hover:text-primary transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-primary mb-6">Services</h4>
                        <ul className="space-y-4 text-primary/60 text-sm">
                            <li>Mental Wellness</li>
                            <li>Mental Strength</li>
                            <li>Relationship Coaching</li>
                            <li>Spiritual Guidance</li>
                            <li>Meditation & Hypnotherapy</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-primary mb-6">Contact Info</h4>
                        <ul className="space-y-4 text-primary/60 text-sm">
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-accent-lavender" />
                                <span>contact@pragneshraval.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-accent-lavender" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={16} className="text-accent-lavender" />
                                <span>Mumbai, India (Online Global)</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 text-primary/40 text-xs">
                    <p>© {new Date().getFullYear()} Pragnesh Raval. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-primary">Privacy Policy</a>
                        <a href="#" className="hover:text-primary">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
