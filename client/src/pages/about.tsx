import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Award } from "lucide-react";
import { NavigationMenu } from "@/components/navigation-menu";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function About() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-foreground font-sans">
      <NavigationMenu />

      <main className="pt-24">
        <section className="relative py-28 md:py-36 overflow-hidden">
          <div className="container mx-auto px-6 md:px-8 relative z-10">
            <div className="max-w-4xl">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px w-12 bg-orange-brand"></div>
                  <span className="text-xs font-bold tracking-[0.3em] text-orange-brand uppercase">Our Story</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tight text-green-dark mb-10 leading-[0.9]" data-testid="text-about-heading">
                  The Standard for <br/>
                  <span className="text-orange-brand italic">Honest Snacking.</span>
                </h1>
                
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
                  HSnack is redefining the Indian snacking category with premium sourcing, roasted integrity, and transparent nutrition. No compromises, just clean power.
                </p>
              </motion.div>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-1/2 h-full hidden md:block z-0 opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-cream"></div>
            <img src="/images/about-hero.png" alt="Premium Sourcing" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </section>

        <section className="py-28 md:py-36 bg-green-dark relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[200px] pointer-events-none" />
          <div className="container mx-auto px-6 md:px-8">
            <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
              {[
                { icon: Leaf, title: "Premium Sourcing", desc: "We work directly with farmers in Bihar to source the highest grade Phool Makhana. Only the largest, most perfectly popped seeds make the cut.", color: "text-emerald-300", bg: "bg-emerald-500/10" },
                { icon: ShieldCheck, title: "Roasted Integrity", desc: "Zero frying. We use slow-roasting techniques that preserve nutrients and deliver a superior crunch without the excess oil found in traditional snacks.", color: "text-orange-300", bg: "bg-orange-500/10" },
                { icon: Award, title: "Transparent Nutrition", desc: "What you see is what you get. No hidden sugars, no complex chemical preservatives. Just honest ingredients you can read and understand.", color: "text-amber-300", bg: "bg-amber-500/10" }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <motion.div 
                    whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                    className="bg-white/5 backdrop-blur-sm p-10 md:p-12 rounded-3xl border border-white/8 hover:border-white/15 transition-all duration-500 group"
                  >
                    <div className={`w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center mb-8 ${item.color} group-hover:scale-110 transition-transform duration-500`}>
                      <item.icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold font-serif text-white mb-4">{item.title}</h3>
                    <p className="text-white/50 leading-relaxed text-[15px]">{item.desc}</p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="py-28 md:py-32 bg-orange-brand text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-brand via-orange-brand to-orange-dark opacity-50" />
          <div className="container mx-auto px-6 md:px-8 relative z-10">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-sans font-black italic tracking-tight mb-10">
                READY TO SNACK BETTER?
              </h2>
              <Link href="/#collection">
                <button className="bg-white text-orange-brand px-12 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-cream hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl" data-testid="button-view-collection">
                  View Collection
                </button>
              </Link>
            </FadeIn>
          </div>
        </section>

        <footer className="bg-green-dark pt-14 pb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-green-brand via-orange-brand to-green-brand" />
          <div className="container mx-auto px-6 md:px-8 text-center text-white/25 text-sm">
            <p>&copy; {new Date().getFullYear()} Hara Foods & Nutrition. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
