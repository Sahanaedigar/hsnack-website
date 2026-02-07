import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Leaf, ShieldCheck, Award } from "lucide-react";

export default function About() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-border/40 transition-all duration-300">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/">
            <div className="flex flex-col cursor-pointer group">
              <div className="text-3xl font-sans font-black italic tracking-tighter text-primary leading-none group-hover:opacity-80 transition-opacity">
                HSNACK
              </div>
              <div className="h-px bg-primary/20 w-full my-1"></div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
                BY HARA FOODS & NUTRITION
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-10 text-sm font-bold tracking-widest text-foreground/70 uppercase">
            <Link href="/#collection" className="hover:text-primary transition-colors">Products</Link>
            <Link href="/about" className="text-primary transition-colors">About Us</Link>
            <Link href="/#contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/#partner" className="hidden sm:block bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-bold tracking-wide uppercase hover:bg-primary/90 transition-colors shadow-sm">
              Partner With Us
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12 bg-primary"></div>
                  <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Established Excellence</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tight text-foreground mb-8 leading-[0.9]">
                  The Standard for <br/>
                  <span className="text-primary italic">Honest Snacking.</span>
                </h1>
                
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
                  HSnack is redefining the Indian snacking category with premium sourcing, roasted integrity, and transparent nutrition. No compromises, just clean power.
                </p>
              </motion.div>
            </div>
          </div>
          
          {/* Background visuals */}
          <div className="absolute top-0 right-0 w-1/2 h-full hidden md:block z-0 opacity-20 pointer-events-none">
             <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background"></div>
             <img src="/images/about-hero.png" alt="Premium Sourcing" className="w-full h-full object-cover" />
          </div>
        </section>

        {/* Core Values Grid */}
        <section className="py-24 bg-secondary/5 border-y border-border/50">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-border shadow-sm mb-6">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-serif text-primary">Premium Sourcing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We work directly with farmers in Bihar to source the highest grade Phool Makhana. Only the largest, most perfectly popped seeds make the cut.
                </p>
              </motion.div>

              <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="space-y-4"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-border shadow-sm mb-6">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-serif text-primary">Roasted Integrity</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Zero frying. We use slow-roasting techniques that preserve nutrients and deliver a superior crunch without the excess oil found in traditional snacks.
                </p>
              </motion.div>

              <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.3 }}
                 className="space-y-4"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-border shadow-sm mb-6">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-serif text-primary">Transparent Nutrition</h3>
                <p className="text-muted-foreground leading-relaxed">
                  What you see is what you get. No hidden sugars, no complex chemical preservatives. Just honest ingredients you can read and understand.
                </p>
              </motion.div>
            </div>
          </div>
        </section>


        {/* Footer CTA */}
        <section className="py-24 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-sans font-black italic tracking-tight mb-8">
              READY TO SNACK BETTER?
            </h2>
            <Link href="/#collection">
              <button className="bg-white text-primary px-10 py-4 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-secondary transition-colors shadow-lg">
                View Collection
              </button>
            </Link>
          </div>
        </section>

        {/* Footer (Simplified) */}
        <footer className="bg-background py-12 border-t border-border">
          <div className="container mx-auto px-6 text-center text-muted-foreground text-sm">
             <p>&copy; 2026 HARA Foods & Nutrition Pvt. Ltd. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}