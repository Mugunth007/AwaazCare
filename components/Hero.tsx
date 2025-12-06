"use client";

import { Microphone } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
            {/* Background Noise */}
            <div className="absolute inset-0 noise pointer-events-none z-0" />

            {/* Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-accent-secondary/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Column: Typography */}
                <div className="space-y-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-foreground"
                    >
                        Healthcare that speaks <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">your language.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-lg md:text-xl text-foreground-muted max-w-md"
                    >
                        No typing. No confusing forms. Just talk to Awaaz, and we handle the rest.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative group max-w-lg"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                        <button className="relative w-full flex items-center gap-4 px-6 py-5 bg-surface-highlight border border-white/10 rounded-full shadow-2xl hover:border-white/20 transition-all group-hover:-translate-y-1">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-primary/20 text-accent-primary">
                                <Microphone size={24} weight="fill" />
                            </div>
                            <span className="text-lg text-foreground-muted font-medium group-hover:text-foreground transition-colors">Try speaking now...</span>
                        </button>
                    </motion.div>
                </div>

                {/* Right Column: Visual Artifact */}
                <div className="relative flex justify-center lg:justify-end">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-md aspect-[4/5] bg-surface border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* Chat Interface */}
                        <div className="absolute inset-0 bg-gradient-to-b from-surface to-black/50 p-6 flex flex-col justify-end space-y-6">
                            {/* System Message */}
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white text-xs font-bold shadow-lg">A</div>
                                <div className="bg-surface-highlight border border-white/5 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-foreground">
                                    I understand. Is the pain sharp or dull?
                                </div>
                            </div>

                            {/* User Message (Voice Wave) */}
                            <div className="flex items-center justify-end gap-3">
                                <div className="h-12 px-4 bg-accent-primary/10 rounded-full flex items-center gap-1 border border-accent-primary/20">
                                    {[...Array(5)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: [10, 24, 10] }}
                                            transition={{
                                                duration: 1,
                                                repeat: Infinity,
                                                delay: i * 0.1,
                                                ease: "easeInOut"
                                            }}
                                            className="w-1 bg-accent-primary rounded-full"
                                        />
                                    ))}
                                </div>
                                <div className="w-8 h-8 rounded-full bg-surface-highlight border border-white/10 flex items-center justify-center text-xs font-bold text-foreground-muted">You</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
