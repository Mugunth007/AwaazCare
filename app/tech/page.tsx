import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Tech() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />
            <section className="pt-32 pb-20 px-6">
                <div className="container mx-auto max-w-4xl">
                    <h1 className="text-5xl font-bold mb-6 text-center">Built on advanced AI.</h1>
                    <p className="text-xl text-foreground-muted mb-16 text-center">
                        Our proprietary models are trained on millions of medical conversations.
                    </p>

                    <div className="space-y-24">
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold mb-4">Speech Recognition</h2>
                                <p className="text-foreground-muted text-lg">
                                    State-of-the-art ASR (Automatic Speech Recognition) tuned for Indian accents and medical terminology.
                                </p>
                            </div>
                            <div className="flex-1 h-64 bg-surface rounded-3xl border border-white/10 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/20 to-transparent" />
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold mb-4">Clinical NLP</h2>
                                <p className="text-foreground-muted text-lg">
                                    Extracts symptoms, diagnosis, and medication from unstructured conversation with 99% accuracy.
                                </p>
                            </div>
                            <div className="flex-1 h-64 bg-surface rounded-3xl border border-white/10 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-bl from-accent-secondary/20 to-transparent" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
