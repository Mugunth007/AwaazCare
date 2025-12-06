import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Patients() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />
            <section className="pt-32 pb-20 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="text-5xl font-bold mb-6">Care that listens to you.</h1>
                    <p className="text-xl text-foreground-muted mb-12">
                        AwaazCare is designed for simplicity. No apps to learn, no forms to type. Just speak naturally.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 text-left">
                        <div className="p-8 rounded-3xl bg-surface border border-white/10">
                            <h3 className="text-2xl font-bold mb-4 text-accent-primary">Voice First</h3>
                            <p className="text-foreground-muted">Simply speak in your native language. We support Hindi, Tamil, Punjabi, and 10+ others.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-surface border border-white/10">
                            <h3 className="text-2xl font-bold mb-4 text-accent-secondary">Family Connected</h3>
                            <p className="text-foreground-muted">Your family members can be kept in the loop automatically with WhatsApp updates.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
