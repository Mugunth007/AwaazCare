"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle, CircleNotch } from "@phosphor-icons/react";

export default function BookDemo() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />
            <section className="pt-32 pb-20 px-6 min-h-[80vh] flex items-center justify-center">
                <div className="container mx-auto max-w-lg">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-surface border border-white/10 rounded-3xl p-8 shadow-2xl"
                    >
                        {!submitted ? (
                            <>
                                <h1 className="text-3xl font-bold mb-2 text-center">Book a Demo</h1>
                                <p className="text-foreground-muted text-center mb-8">
                                    See how AwaazCare can transform your clinic.
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-foreground-muted mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-surface-highlight border border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-accent-primary/50 transition-all"
                                            placeholder="Dr. Anjali Gupta"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-foreground-muted mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-surface-highlight border border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-accent-primary/50 transition-all"
                                            placeholder="anjali@clinic.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="org" className="block text-sm font-medium text-foreground-muted mb-2">Organization / Clinic</label>
                                        <input
                                            type="text"
                                            id="org"
                                            className="w-full px-4 py-3 rounded-xl bg-surface-highlight border border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-accent-primary/50 transition-all"
                                            placeholder="Gupta Heart Care"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-bold text-lg shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                                    >
                                        {loading ? <CircleNotch size={24} className="animate-spin" /> : "Schedule Demo"}
                                    </button>
                                </form>
                            </>
                        ) : (
                            <div className="text-center py-12">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <CheckCircle size={40} weight="fill" />
                                </motion.div>
                                <h2 className="text-2xl font-bold mb-4">Request Received!</h2>
                                <p className="text-foreground-muted">
                                    We'll be in touch shortly to schedule your personalized demo.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
