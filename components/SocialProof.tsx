"use client";

const partners = [
    "Apollo Hospitals",
    "Max Healthcare",
    "Fortis",
    "Narayana Health",
    "Manipal Hospitals"
];

export default function SocialProof() {
    return (
        <section className="py-12 border-y border-white/10 bg-background">
            <div className="container mx-auto px-6">
                <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                    {partners.map((partner, index) => (
                        <div key={index} className="text-xl font-bold text-foreground hover:opacity-100 hover:text-white transition-all cursor-default">
                            {partner}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
