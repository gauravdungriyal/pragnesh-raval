import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-neutral-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 uppercase tracking-wider">
                    <div className="col-span-1 sm:col-span-2 lg:col-span-1">
                        <h3 className="text-2xl font-serif font-bold text-primary mb-6 normal-case tracking-normal">Pragnesh Raval</h3>
                        <p className="text-primary/60 text-sm leading-relaxed mb-6 normal-case tracking-normal">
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
                        <h4 className="font-bold text-primary mb-6 text-xs">Mental Wellness</h4>
                        <ul className="space-y-3 text-primary/60 text-[10px] font-medium">
                            {[
                                { name: 'Addiction', id: 'addiction' },
                                { name: 'Anxiety', id: 'anxiety' },
                                { name: 'Depression', id: 'depression' },
                                { name: 'Fear/Phobia', id: 'fear-phobia' },
                                { name: 'Stress', id: 'stress' }
                            ].map((item) => (
                                <li key={item.id}>
                                    <Link to={`/service/${item.id}`} className="hover:text-primary transition-colors">{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                        <h4 className="font-bold text-primary mb-6 mt-8 text-xs">Relationship</h4>
                        <ul className="space-y-3 text-primary/60 text-[10px] font-medium">
                            {[
                                { name: 'Relationship with You', id: 'relationship-you' },
                                { name: 'Relationship with Rest of the World', id: 'relationship-world' }
                            ].map((item) => (
                                <li key={item.id}>
                                    <Link to={`/service/${item.id}`} className="hover:text-primary transition-colors">{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-primary mb-6 text-xs">Mental Strength</h4>
                        <ul className="space-y-3 text-primary/60 text-[10px] font-medium">
                            {[
                                { name: 'Meditation', id: 'meditation' },
                                { name: 'Manifestation', id: 'manifestation' },
                                { name: 'Reiki', id: 'reiki' },
                                { name: 'Hypnotherapy', id: 'hypnotherapy' },
                                { name: 'Self-Development & Skills', id: 'self-development' }
                            ].map((item) => (
                                <li key={item.id}>
                                    <Link to={`/service/${item.id}`} className="hover:text-primary transition-colors">{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-primary mb-6 text-xs">Other Services</h4>
                        <ul className="space-y-3 text-primary/60 text-[10px] font-medium">
                            {[
                                { name: 'Tarot', id: 'tarot' },
                                { name: 'Numerology', id: 'numerology' },
                                { name: 'Signature Analysis', id: 'signature-analysis' },
                                { name: 'PLR', id: 'plr' },
                                { name: 'NLP', id: 'nlp' }
                            ].map((item) => (
                                <li key={item.id}>
                                    <Link to={`/service/${item.id}`} className="hover:text-primary transition-colors">{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-primary mb-6 text-xs">Quick Links</h4>
                        <ul className="space-y-3 text-primary/60 text-[10px] font-medium mb-8">
                            {['Home', 'About', 'Services', 'Process', 'Testimonials'].map((link) => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase().replace(' ', '')}`} className="hover:text-primary transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                        <h4 className="font-bold text-primary mb-6 text-xs">Contact Info</h4>
                        <ul className="space-y-3 text-primary/60 text-[10px] font-medium">
                            <li className="flex items-center gap-3 lowercase">
                                <Mail size={14} className="text-accent-lavender" />
                                <span>contact@pragneshraval.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={14} className="text-accent-lavender" />
                                <span>+91 98765 43210</span>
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
