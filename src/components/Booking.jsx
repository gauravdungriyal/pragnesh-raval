import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Send, CheckCircle } from 'lucide-react';

const Booking = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    const services = [
        "Addiction",
        "Anxiety",
        "Depression",
        "Fear/Phobia",
        "Stress",
        "Meditation",
        "Manifestation",
        "Reiki",
        "Hypnotherapy",
        "Self-Development & Skills",
        "Relationship with You",
        "Relationship with Rest of the World",
        "Tarot",
        "Signature Analysis",
        "Numerology",
        "NLP",
        "PLR"
    ];

    if (isSubmitted) {
        return (
            <section id="booking" className="py-24 bg-neutral-soft">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="premium-card p-16"
                    >
                        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                        <h2 className="text-3xl font-serif font-bold text-primary mb-4">Request Received</h2>
                        <p className="text-primary/70 mb-8 max-w-md mx-auto">
                            Your session request has been successfully received. We will contact you shortly to confirm your preferred time.
                        </p>
                        <button
                            onClick={() => setIsSubmitted(false)}
                            className="px-8 py-3 bg-primary text-white rounded-full font-semibold"
                        >
                            Go Back
                        </button>
                    </motion.div>
                </div>
            </section>
        );
    }

    return (
        <section id="booking" className="py-24 bg-neutral-soft">
            <div className="max-w-5xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Start Your Journey</h2>
                        <p className="text-primary/70 text-lg mb-8 leading-relaxed">
                            Take the first step towards emotional clarity and mental wellness. Schedule a session today and begin your transformation.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-accent-lavender/10 rounded-xl flex items-center justify-center shrink-0">
                                    <Calendar className="text-accent-lavender" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary">Flexible Scheduling</h4>
                                    <p className="text-sm text-primary/60">Sessions available worldwide via Zoom or in-person.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 md:p-10 rounded-[32px] shadow-2xl border border-neutral-100"
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary/50 uppercase ml-1">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent-lavender/20 focus:border-accent-lavender transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary/50 uppercase ml-1">Phone</label>
                                    <input
                                        required
                                        type="tel"
                                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent-lavender/20 focus:border-accent-lavender transition-all"
                                        placeholder="+1 234 567 890"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary/50 uppercase ml-1">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent-lavender/20 focus:border-accent-lavender transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary/50 uppercase ml-1">Select Service</label>
                                <select className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent-lavender/20 focus:border-accent-lavender transition-all appearance-none cursor-pointer">
                                    {services.map((s, i) => (
                                        <option key={i} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary/50 uppercase ml-1">Preferred Date</label>
                                <input
                                    required
                                    type="date"
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent-lavender/20 focus:border-accent-lavender transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary/50 uppercase ml-1">Your Message</label>
                                <textarea
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-accent-lavender/20 focus:border-accent-lavender transition-all resize-none"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary-light transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-primary/20"
                            >
                                Book Your Session
                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Booking;
