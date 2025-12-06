"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarCheck, User } from "@phosphor-icons/react";

export default function InteractiveDemo() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const opacityWave = useTransform(scrollYProgress, [0.2, 0.3, 0.5], [0, 1, 0]);
    const opacityUI = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
    const scaleUI = useTransform(scrollYProgress, [0.4, 0.6], [0.95, 1]);

    return (
        <section ref={containerRef} className="min-h-[200vh] relative bg-background">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
                <div className="text-center mb-12 absolute top-24 z-10">
                    <h2 className="text-4xl font-bold text-foreground mb-4">You speak. Awaaz organizes.</h2>
                    <p className="text-lg text-foreground-muted mb-2">Watch how voice turns into action.</p>
                </div>
                <div className="relative w-full max-w-2xl aspect-video bg-surface rounded-3xl shadow-2xl border border-white/10 overflow-hidden p-8 flex items-center justify-center mt-12">

                    {/* Stage 2: Voice Waveform */}
                    <motion.div
                        style={{ opacity: opacityWave }}
                        className="absolute inset-0 flex items-center justify-center bg-surface z-20"
                    >
                        <div className="flex items-center gap-2">
                            {[...Array(8)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ height: [20, 60, 20] }}
                                    transition={{
                                        duration: 0.8,
                                        repeat: Infinity,
                                        delay: i * 0.1,
                                        ease: "easeInOut"
                                    }}
                                    className="w-2 bg-accent-primary rounded-full"
                                />
                            ))}
                        </div>
                        <p className="absolute mt-20 text-foreground-muted font-medium">&quot;Book an appointment for tomorrow&quot;</p>
                    </motion.div>

                    {/* Stage 3: UI Build */}
                    <motion.div
                        style={{ opacity: opacityUI, scale: scaleUI }}
                        className="w-full h-full flex flex-col gap-4"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div className="font-bold text-xl text-foreground">Appointments</div>
                            <div className="w-8 h-8 rounded-full bg-surface-highlight" />
                        </div>

                        {/* Calendar Slot */}
                        <div className="flex-1 bg-surface-highlight/30 rounded-xl p-6 border border-white/5 flex flex-col justify-center items-center gap-4">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="w-16 h-16 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary"
                            >
                                <CalendarCheck size={32} weight="fill" />
                            </motion.div>
                            <div className="text-center">
                                <div className="font-bold text-lg text-foreground">Appointment Confirmed</div>
                                <div className="text-foreground-muted">Tomorrow, 10:00 AM</div>
                            </div>

                            <div className="flex items-center gap-3 bg-surface p-3 rounded-lg shadow-sm border border-white/10 w-full max-w-xs">
                                <div className="w-10 h-10 rounded-full bg-accent-secondary/20 flex items-center justify-center text-accent-secondary">
                                    <User size={20} weight="fill" />
                                </div>
                                <div>
                                    <div className="font-medium text-sm text-foreground">Dr. Sharma</div>
                                    <div className="text-xs text-foreground-muted">Cardiologist</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
