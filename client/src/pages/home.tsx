import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Leaf, Heart, ShieldCheck, Sun, Star, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const heroImages = [
  "/images/hero-ingredients.png", // Keep the original generated one as part of rotation or remove if desired. I'll keep it for variety.
  "/images/hero-1.png",
  "/images/hero-2.png",
  "/images/hero-3.png",
  "/images/hero-4.png"
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-border/40 transition-all duration-300">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          {/* Brand Logo Area */}
          <div className="flex flex-col">
            <div className="text-3xl font-sans font-black italic tracking-tighter text-primary leading-none">
              HSNACK
            </div>
            <div className="h-px bg-primary/20 w-full my-1"></div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
              BY HARA FOODS & NUTRITION
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-10 text-sm font-bold tracking-widest text-foreground/70 uppercase">
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#belief" className="hover:text-primary transition-colors">Why HSnack</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
             <button className="relative group p-2 hover:bg-secondary/20 rounded-full transition-colors">
              <ShoppingBag className="w-6 h-6 text-primary" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center rounded-full">0</span>
            </button>
            <button className="hidden sm:block bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-bold tracking-wide uppercase hover:bg-primary/90 transition-colors shadow-sm">
              Partner With Us
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10" />
          <AnimatePresence mode="popLayout">
            <motion.img 
              key={currentImageIndex}
              src={heroImages[currentImageIndex]} 
              alt="Natural Ingredients" 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 0.8, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover saturate-[1.2] brightness-105 contrast-[1.05]"
            />
          </AnimatePresence>
        </div>
        
        <div className="container mx-auto px-6 relative z-20">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-3 mb-8">
               <div className="h-0.5 w-12 bg-orange-600"></div>
               <span className="text-xs font-bold tracking-[0.2em] text-orange-600 uppercase">
                 Established Excellence
               </span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl font-sans font-black tracking-tight text-primary mb-8 text-balance leading-[0.9]">
              The Standard <br/>
              for <br/>
              <span className="italic text-primary">Honest</span> <br/>
              Snacking.
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-12 text-balance font-medium">
              HSnack is redefining the Indian snacking category with premium sourcing, roasted integrity, and transparent nutrition. No compromises, just clean power.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <a href="#products" className="h-14 px-8 rounded-sm bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group">
                Explore Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#roadmap" className="h-14 px-8 rounded-sm bg-transparent border-2 border-primary text-primary font-bold text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center">
                Read Roadmap
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative aspect-square md:aspect-[4/5] bg-secondary/20 rounded-2xl overflow-hidden">
               <img 
                src="/images/product-makhana.png" 
                alt="Simplicity in food" 
                className="w-full h-full object-cover saturate-[1.2] brightness-105 contrast-[1.05]"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-8">
                Why is healthy eating so complicated?
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Walk into any supermarket in India today, and you’re greeted with rows of "healthy" snacks that are anything but. Hidden sugars, complex chemicals, and misleading labels have become the norm.
                </p>
                <p>
                  We believe you shouldn't need a degree in biochemistry to know what you're feeding your family. The gap between what we need (simple, honest nutrition) and what we get (processed, expensive hype) has never been wider.
                </p>
                <p className="font-medium text-foreground">
                  It’s time for a change. It’s time for simple.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Belief */}
      <section id="belief" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10"></div>
        <img 
          src="/images/texture-leaf.png" 
          alt="Texture" 
          className="absolute inset-0 w-full h-full object-cover opacity-[0.03] mix-blend-multiply -z-10" 
        />
        
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-6">Our Philosophy</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-primary leading-tight mb-12">
            "We believe nutrition should be <span className="italic font-normal">simple</span>, <span className="italic font-normal">affordable</span>, and <span className="italic font-normal">honest</span>."
          </h3>
          
          <div className="grid md:grid-cols-3 gap-12 text-left mt-20">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm mb-2">
                <Leaf className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-serif font-semibold text-foreground">Clean Ingredients</h4>
              <p className="text-muted-foreground">No hidden nasties. If your grandmother wouldn't recognize it, we don't use it.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-serif font-semibold text-foreground">Honest Labeling</h4>
              <p className="text-muted-foreground">Complete transparency. We tell you exactly what you're eating and why.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm mb-2">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-serif font-semibold text-foreground">Accessible Health</h4>
              <p className="text-muted-foreground">Good food shouldn't be a luxury. We price for the many, not the few.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We're Building */}
      <section id="products" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-serif text-primary mb-6">Introducing HSnack</h2>
            <p className="text-xl text-muted-foreground">
              Our first step towards better daily habits. A range of simple, wholesome snacks designed for the modern Indian lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="aspect-[4/3] bg-secondary/10 relative overflow-hidden">
                <img 
                  src="/images/product-makhana.png" 
                  alt="Roasted Makhana" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 saturate-[1.2] brightness-105 contrast-[1.05]"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-primary mb-2">Roasted Makhana</h3>
                <p className="text-muted-foreground mb-6">Fox nuts roasted to perfection with a pinch of Himalayan pink salt. No oil, just crunch.</p>
                <div className="flex gap-2">
                   <span className="px-3 py-1 rounded-full bg-secondary/30 text-xs font-semibold text-primary-foreground/80">High Protein</span>
                   <span className="px-3 py-1 rounded-full bg-secondary/30 text-xs font-semibold text-primary-foreground/80">Gluten Free</span>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-border/50 hover:shadow-lg transition-all duration-300">
              <div className="aspect-[4/3] bg-secondary/10 relative overflow-hidden">
                <img 
                  src="/images/product-seeds.png" 
                  alt="Super Seeds Mix" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 saturate-[1.2] brightness-105 contrast-[1.05]"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-primary mb-2">Super Seeds Mix</h3>
                <p className="text-muted-foreground mb-6">A power-packed blend of pumpkin, sunflower, and flax seeds for your daily omega-3 boost.</p>
                <div className="flex gap-2">
                   <span className="px-3 py-1 rounded-full bg-secondary/30 text-xs font-semibold text-primary-foreground/80">Omega-3</span>
                   <span className="px-3 py-1 rounded-full bg-secondary/30 text-xs font-semibold text-primary-foreground/80">Fiber Rich</span>
                </div>
              </div>
            </div>

             {/* Vision Card */}
             <div className="bg-primary text-primary-foreground rounded-2xl p-10 flex flex-col justify-between">
               <div>
                  <h3 className="text-2xl font-serif mb-4">More than just snacks.</h3>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    HARA Foods & Nutrition is built to be a platform. We are starting with snacking, but our vision is to solve daily nutrition for every meal of the day.
                  </p>
               </div>
               <div className="mt-8">
                 <div className="font-serif italic text-lg opacity-90">Coming Soon:</div>
                 <ul className="mt-4 space-y-2 opacity-80">
                   <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Functional Hydration</li>
                   <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Kids Nutrition</li>
                 </ul>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-24 bg-secondary/20 border-y border-border/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif text-primary mb-12">Who We Are For</h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {['Health-Conscious Adults', 'Growing Families', 'Busy Professionals', 'Mindful Eaters'].map((item, i) => (
              <div key={i} className="px-8 py-4 bg-white rounded-full border border-border shadow-sm text-foreground font-medium">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-4xl font-serif text-primary mb-6">Our Roadmap</h2>
              <p className="text-muted-foreground leading-relaxed">
                We are building for the long term. This isn't a quick-flip startup; it's a generational company in the making. Here is how we see the next few years.
              </p>
            </div>
            <div className="md:w-2/3 space-y-12">
              <div className="relative pl-8 border-l-2 border-secondary">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white"></div>
                <h4 className="text-xl font-bold text-primary mb-2">Phase 1: Healthy Snacking</h4>
                <p className="text-muted-foreground">Replacing the "junk" in your pantry with clean, honest alternatives like makhana and seed mixes. Building the trust foundation.</p>
              </div>
              <div className="relative pl-8 border-l-2 border-secondary/30">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary border-4 border-white"></div>
                <h4 className="text-xl font-bold text-foreground/60 mb-2">Phase 2: Functional Nutrition</h4>
                <p className="text-muted-foreground">Targeted nutrition solutions for specific health needs—energy, gut health, and immunity.</p>
              </div>
              <div className="relative pl-8 border-l-2 border-secondary/30">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary border-4 border-white"></div>
                <h4 className="text-xl font-bold text-foreground/60 mb-2">Phase 3: The Daily Platform</h4>
                <p className="text-muted-foreground">A comprehensive ecosystem of products and services that power your family's entire nutritional life.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 max-w-4xl mx-auto leading-tight">
            Be part of the nutrition revolution.
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
            We are just getting started. Join our community to get early access to our products and help shape the future of HARA.
          </p>
          
          <form className="max-w-md mx-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-4 rounded-full bg-primary-foreground text-primary placeholder:text-primary/40 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <button className="px-8 py-4 rounded-full bg-secondary text-secondary-foreground font-bold hover:bg-white hover:text-primary transition-colors">
              Join
            </button>
          </form>
          <p className="mt-6 text-sm opacity-60">No spam. Just honest updates.</p>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-16 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-serif font-bold tracking-tight text-primary mb-6">
                HARA<span className="text-foreground/80 font-normal">FOODS</span>
              </div>
              <p className="text-muted-foreground max-w-xs">
                HARA Foods & Nutrition Pvt. Ltd.<br/>
                Building a healthier India, one bite at a time.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-6">Company</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About Us</a></li>
                <li><a href="#" className="hover:text-primary">Our Story</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
                <li><a href="#" className="hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-6">Connect</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Instagram</a></li>
                <li><a href="#" className="hover:text-primary">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; 2026 HARA Foods & Nutrition Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
