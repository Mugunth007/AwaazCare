import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Doctors() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />
            <section className="pt-32 pb-20 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="text-5xl font-bold mb-6">Focus on care, not paperwork.</h1>
                    <p className="text-xl text-foreground-muted mb-12">
                        Automated documentation, prescription generation, and follow-ups.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 text-left">
                        <div className="p-6 rounded-2xl bg-surface border border-white/10">
                            <div className="h-10 w-10 rounded-full bg-accent-primary/20 mb-4" />
                            <h3 className="text-xl font-bold mb-2">Auto-Scribe</h3>
                            <p className="text-sm text-foreground-muted">Consultations are transcribed and summarized automatically.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-surface border border-white/10">
                            <div className="h-10 w-10 rounded-full bg-accent-secondary/20 mb-4" />
                            <h3 className="text-xl font-bold mb-2">Smart Rx</h3>
                            <p className="text-sm text-foreground-muted">Generate prescriptions by voice command.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-surface border border-white/10">
                            <div className="h-10 w-10 rounded-full bg-white/10 mb-4" />
                            <h3 className="text-xl font-bold mb-2">Analytics</h3>
                            <p className="text-sm text-foreground-muted">Track patient outcomes and clinic performance.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
