"use client";

import { SpeakerHigh } from "@phosphor-icons/react";

export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 pt-24 pb-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-24">
                    <div className="col-span-2">
                        <h3 className="text-2xl font-bold text-foreground mb-6">AwaazCare</h3>
                        <p className="text-foreground-muted max-w-xs mb-8">
                            Making healthcare accessible through the power of voice.
                        </p>
                        <button className="flex items-center gap-2 px-4 py-2 bg-surface-highlight rounded-full text-sm font-medium text-foreground hover:bg-white/10 transition-colors border border-white/5">
                            <SpeakerHigh size={18} />
                            Listen to this page
                        </button>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-foreground-muted uppercase tracking-widest mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-foreground-muted">
                            <li><a href="/patients" className="hover:text-foreground transition-colors">For Patients</a></li>
                            <li><a href="/doctors" className="hover:text-foreground transition-colors">For Doctors</a></li>
                            <li><a href="/tech" className="hover:text-foreground transition-colors">Integrations</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-foreground-muted uppercase tracking-widest mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-foreground-muted">
                            <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Press</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-foreground-muted uppercase tracking-widest mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-foreground-muted">
                            <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">HIPAA</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-sm text-foreground-muted">
                    <p>© 2025 AwaazCare Inc. All rights reserved.</p>
                    <div className="flex items-center gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
                        <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
