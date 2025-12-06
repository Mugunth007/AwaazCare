"use client";

import { motion } from "framer-motion";
import { Lock, Prescription, TextAa, Users } from "@phosphor-icons/react";
import clsx from "clsx";

const cards = [
    {
        id: 1,
        title: "Multilingual Support",
        description: "We speak 12+ Indian languages fluently.",
        className: "col-span-1 md:col-span-2 row-span-2 aspect-square md:aspect-auto",
        visual: (
            <div className="absolute inset-0 flex items-center justify-center bg-surface-highlight/50">
                {/* Abstract Map Representation */}
                <div className="relative w-3/4 h-3/4 opacity-10 bg-[url('/grid.svg')] bg-center bg-no-repeat invert" />
                <motion.div
                    className="absolute top-1/4 left-1/4 bg-surface px-3 py-1.5 rounded-full shadow-lg text-xs font-medium text-foreground border border-white/10"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    Namaste
                </motion.div>
                <motion.div
                    className="absolute bottom-1/3 right-1/4 bg-surface px-3 py-1.5 rounded-full shadow-lg text-xs font-medium text-foreground border border-white/10"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
                >
                    Vanakkam
                </motion.div>
                <motion.div
                    className="absolute top-1/2 left-1/2 bg-surface px-3 py-1.5 rounded-full shadow-lg text-xs font-medium text-foreground border border-white/10"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1, ease: "easeInOut" }}
                >
                    Sat Sri Akaal
                </motion.div>
            </div>
        )
    },
    {
        id: 2,
        title: "Accessibility First",
        description: "Designed for 70+. Big buttons, clear text.",
        className: "col-span-1 row-span-2",
        visual: (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-surface-highlight/30">
                <div className="w-full bg-surface rounded-xl shadow-lg border border-white/10 p-4 space-y-3">
                    <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                    <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                    <div className="mt-4 flex items-center justify-between">
                        <TextAa size={20} className="text-foreground-muted" />
                        <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-accent-primary"
                                animate={{ width: ["0%", "100%", "0%"] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                        </div>
                        <TextAa size={28} className="text-foreground" />
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 3,
        title: "Bank-grade Privacy",
        description: "HIPAA compliant encryption.",
        className: "col-span-1",
        visual: (
            <div className="absolute inset-0 flex items-center justify-center bg-accent-primary/5">
                <Lock size={48} weight="duotone" className="text-accent-primary opacity-80" />
            </div>
        )
    },
    {
        id: 4,
        title: "Instant Prescriptions",
        description: "WhatsApp delivery in seconds.",
        className: "col-span-1",
        visual: (
            <div className="absolute inset-0 flex items-center justify-center bg-accent-secondary/5">
                <Prescription size={48} weight="duotone" className="text-accent-secondary opacity-80" />
            </div>
        )
    },
    {
        id: 5,
        title: "Family Updates",
        description: "Keep loved ones in the loop automatically.",
        className: "col-span-1",
        visual: (
            <div className="absolute inset-0 flex items-center justify-center bg-blue-500/5">
                <Users size={48} weight="duotone" className="text-blue-500 opacity-80" />
            </div>
        )
    }
];

export default function TrustGrid() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="mb-16 max-w-2xl">
                    <h2 className="text-4xl font-bold text-foreground mb-4">Built for trust.</h2>
                    <p className="text-lg text-foreground-muted">Technology that respects the doctor-patient relationship.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {cards.map((card) => (
                        <motion.div
                            key={card.id}
                            whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)" }}
                            className={clsx(
                                "relative group overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-lg transition-all duration-300",
                                card.className
                            )}
                        >
                            {card.visual}
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-surface via-surface/90 to-transparent">
                                <h3 className="text-xl font-semibold text-foreground mb-1">{card.title}</h3>
                                <p className="text-sm text-foreground-muted">{card.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
