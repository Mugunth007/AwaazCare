import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import TrustGrid from "@/components/TrustGrid";
import InteractiveDemo from "@/components/InteractiveDemo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <TrustGrid />
      <InteractiveDemo />
      <Footer />
    </main>
  );
}
