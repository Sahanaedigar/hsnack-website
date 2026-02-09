import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Award } from "lucide-react";
import { NavigationMenu } from "@/components/navigation-menu";

export default function About() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-foreground font-sans selection:bg-green-brand/20">
      <NavigationMenu />

      <main className="pt-24">
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-green-brand"></div>
                  <span className="text-xs font-bold tracking-[0.2em] text-green-brand uppercase">Established Excellence</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tight text-green-dark mb-8 leading-[0.9]" data-testid="text-about-heading">
                  The Standard for <br/>
                  <span className="text-orange-brand italic">Honest Snacking.</span>
                </h1>
                
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
                  HSnack is redefining the Indian snacking category with premium sourcing, roasted integrity, and transparent nutrition. No compromises, just clean power.
                </p>
              </motion.div>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-1/2 h-full hidden md:block z-0 opacity-15 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-cream"></div>
            <img src="/images/about-hero.png" alt="Premium Sourcing" className="w-full h-full object-cover" />
          </div>
        </section>

        <section className="py-24 bg-green-dark">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Leaf, title: "Premium Sourcing", desc: "We work directly with farmers in Bihar to source the highest grade Phool Makhana. Only the largest, most perfectly popped seeds make the cut.", color: "text-emerald-300" },
                { icon: ShieldCheck, title: "Roasted Integrity", desc: "Zero frying. We use slow-roasting techniques that preserve nutrients and deliver a superior crunch without the excess oil found in traditional snacks.", color: "text-orange-300" },
                { icon: Award, title: "Transparent Nutrition", desc: "What you see is what you get. No hidden sugars, no complex chemical preservatives. Just honest ingredients you can read and understand.", color: "text-amber-300" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4"
                >
                  <div className={`w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 ${item.color}`}>
                    <item.icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold font-serif text-white">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-orange-brand text-white text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-sans font-black italic tracking-tight mb-8">
              READY TO SNACK BETTER?
            </h2>
            <Link href="/#collection">
              <button className="bg-white text-orange-brand px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-cream hover:scale-105 transition-all shadow-lg" data-testid="button-view-collection">
                View Collection
              </button>
            </Link>
          </div>
        </section>

        <footer className="bg-green-dark py-12">
          <div className="container mx-auto px-6 text-center text-white/30 text-sm">
            <p>&copy; {new Date().getFullYear()} HARA Foods & Nutrition Pvt. Ltd. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
