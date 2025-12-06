"use client";

import Link from "next/link";
import { WarningCircle } from "@phosphor-icons/react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
    const { scrollY } = useScroll();
    const scale = useTransform(scrollY, [0, 100], [1, 0.98]);

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
            <motion.nav
                style={{ scale }}
                className="flex items-center justify-between w-full max-w-5xl px-6 py-3 glass rounded-full shadow-2xl transition-all pointer-events-auto"
            >
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-lg font-bold tracking-tight text-foreground hover:text-white transition-colors">
                        AwaazCare
                    </Link>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground-muted">
                        <Link href="/patients" className="hover:text-foreground transition-colors">For Patients</Link>
                        <Link href="/doctors" className="hover:text-foreground transition-colors">For Doctors</Link>
                        <Link href="/tech" className="hover:text-foreground transition-colors">Our Tech</Link>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="hidden md:flex items-center justify-center w-8 h-8 rounded-full border border-accent-primary/20 text-accent-primary hover:bg-accent-primary/10 transition-colors" aria-label="Emergency Mode">
                        <WarningCircle size={18} weight="bold" />
                    </button>
                    <Link href="/book-demo">
                        <button className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-accent-primary/20">
                            Book Demo
                        </button>
                    </Link>
                </div>
            </motion.nav>
        </div>
    );
}
