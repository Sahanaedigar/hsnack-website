import { NavigationMenu } from "@/components/navigation-menu";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, X, Instagram, Linkedin, Twitter, Leaf, Shield, Sparkles, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import heroVideo from "../assets/videos/hero-bg.mp4";

const FadeInWhenVisible = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const makhanaProducts = [
  {
    name: "Zesty Peri Peri",
    description: "A bold, citrus-spiced blend for active palates.",
    longDescription: "A fiery dance of African Bird's Eye Chili and zesty lemon. Perfectly balanced for those who crave a spicy kick without the burn. The ultimate guilt-free party starter.",
    image: "/images/hsnack-packet-peri.png",
    bg: "bg-orange-light",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"],
    nutrition: { calories: "120 kcal", protein: "4g", fat: "5g", carbs: "18g", fiber: "2g" }
  },
  {
    name: "Tangy Tomato",
    description: "Sun-dried tomato extract with a sweet-sour balance.",
    longDescription: "Nostalgia in every bite. Sun-ripened tomatoes blended with a secret mix of aromatic spices. Sweet, savory, and impossibly tangy — a timeless classic reinvented.",
    image: "/images/hsnack-packet-tomato.png",
    bg: "bg-red-50",
    benefits: ["Low Fat", "No Artificial Color", "115 Kcal"],
    nutrition: { calories: "115 kcal", protein: "3.5g", fat: "4.5g", carbs: "19g", fiber: "2g" }
  },
  {
    name: "Minty Pudina",
    description: "Refreshing dried mint leaves with black salt.",
    longDescription: "Cooling Himalayas mint meets zestful black salt. A refreshing palate cleanser that transforms snacking into a rejuvenating experience. Crisp, light, and aromatically soothing.",
    image: "/images/hsnack-packet-pudina.png",
    bg: "bg-green-light",
    benefits: ["Low Fat", "No Artificial Color", "110 Kcal"],
    nutrition: { calories: "110 kcal", protein: "4g", fat: "4g", carbs: "18g", fiber: "2.5g" }
  }
];

const seedProducts = [
  { name: "Flaxseeds", description: "Rich in Omega-3s and fiber.", image: "/images/hsnack-packet-flax.png", bg: "bg-amber-50", nutrition: { calories: "150 kcal", protein: "5g", fat: "12g", carbs: "8g", fiber: "8g" } },
  { name: "Chia Seeds", description: "The ultimate superfood powerhouse.", image: "/images/hsnack-packet-chia.png", bg: "bg-slate-50", nutrition: { calories: "140 kcal", protein: "4.5g", fat: "9g", carbs: "12g", fiber: "10g" } },
  { name: "Hemp Seeds", description: "Complete plant-based protein.", image: "/images/hsnack-packet-hemp.png", bg: "bg-green-50", nutrition: { calories: "160 kcal", protein: "10g", fat: "13g", carbs: "2g", fiber: "1g" } },
  { name: "Sesame Seeds", description: "Nutty, crunchy, and calcium-rich.", image: "/images/hsnack-packet-sesame.png", bg: "bg-yellow-50", nutrition: { calories: "160 kcal", protein: "5g", fat: "14g", carbs: "6g", fiber: "3g" } },
  { name: "Pumpkin Seeds", description: "Packed with magnesium and zinc.", image: "/images/hsnack-packet-pumpkin.png", bg: "bg-emerald-50", nutrition: { calories: "170 kcal", protein: "9g", fat: "14g", carbs: "4g", fiber: "2g" } },
  { name: "Sunflower Seeds", description: "Vitamin E rich everyday snack.", image: "/images/hsnack-packet-sunflower.png", bg: "bg-yellow-50", nutrition: { calories: "165 kcal", protein: "6g", fat: "14g", carbs: "6g", fiber: "3g" } },
  { name: "Super 7 Mix", description: "The perfect blend of all things good.", image: "/images/hsnack-packet-mix.png", bg: "bg-blue-50", nutrition: { calories: "155 kcal", protein: "7g", fat: "12g", carbs: "7g", fiber: "5g" } }
];

const heroSlides = [
  {
    title: "ZESTY",
    subtitle: "PERI PERI",
    suffix: "CRUNCH",
    description: "Experience the perfect collision of roasted crunch and bold spices. The snack that swings between healthy and addictive.",
    image: "/images/hsnack-packet-peri-hero.png",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"]
  },
  {
    title: "TANGY",
    subtitle: "TOMATO",
    suffix: "TWIST",
    description: "Sun-ripened tomatoes meet a hint of sweetness. A nostalgic yet modern flavor that keeps you coming back.",
    image: "/images/hsnack-packet-tomato-hero.png",
    benefits: ["Low Fat", "No Artificial Color", "115 Kcal"]
  },
  {
    title: "MINTY",
    subtitle: "PUDINA",
    suffix: "BREEZE",
    description: "Cool mint leaves blended with zesty black salt. A refreshing crunch that cleanses the palate.",
    image: "/images/hsnack-packet-pudina-hero.png",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"]
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedNutrition, setSelectedNutrition] = useState<{name: string, nutrition: any} | null>(null);
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiRequest("POST", "/api/newsletter", { email });
      const data = await res.json();
      toast({ title: "Subscribed!", description: data.message });
      setEmail("");
    } catch (error: any) {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    }
  }

  return (
    <div className="min-h-screen bg-cream text-foreground overflow-x-hidden font-sans">
      
      <AnimatePresence>
        {selectedNutrition && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedNutrition(null)}
              className="fixed inset-0 bg-black/50 z-[80] backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-0 m-auto w-full max-w-sm h-fit bg-cream-light z-[90] p-8 shadow-2xl rounded-3xl border border-green-brand/15"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-green-dark font-serif">{selectedNutrition.name}</h3>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">Nutrition Facts (per 30g)</p>
                </div>
                <button onClick={() => setSelectedNutrition(null)} className="p-2 hover:bg-green-brand/10 rounded-full transition-all duration-200 hover:rotate-90" data-testid="button-close-nutrition">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              <div className="space-y-1">
                {[
                  { label: "Calories", value: selectedNutrition.nutrition.calories, highlight: true },
                  { label: "Protein", value: selectedNutrition.nutrition.protein },
                  { label: "Total Fat", value: selectedNutrition.nutrition.fat },
                  { label: "Carbohydrates", value: selectedNutrition.nutrition.carbs },
                  { label: "Dietary Fiber", value: selectedNutrition.nutrition.fiber },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex justify-between items-center py-3.5 border-b border-border/60"
                  >
                    <span className={item.highlight ? "font-bold text-foreground" : "text-muted-foreground"}>{item.label}</span>
                    <span className={`font-mono font-bold ${item.highlight ? "text-orange-brand text-lg" : "text-foreground"}`}>{item.value}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8">
                <button 
                  onClick={() => setSelectedNutrition(null)}
                  className="w-full bg-green-brand text-white py-4 text-xs font-bold tracking-widest uppercase hover:bg-green-dark active:scale-[0.98] transition-all duration-200 rounded-2xl shadow-md shadow-green-brand/20"
                  data-testid="button-close-nutrition-modal"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <NavigationMenu />

      <motion.div ref={heroRef} className="relative h-screen flex items-center overflow-hidden" style={{ opacity: heroOpacity }}>
        <motion.div className="absolute inset-0 z-0" style={{ scale: heroScale }}>
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30 z-10" />
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src={heroVideo} type="video/mp4" />
          </video>
        </motion.div>
        
        <div className="container mx-auto px-6 md:px-8 relative z-20 h-full flex flex-col justify-center pt-24 pb-16">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl mr-auto text-left"
            >
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/15 backdrop-blur-xl border border-white/20 mb-10"
              >
                <span className="w-2 h-2 rounded-full animate-pulse bg-orange-brand" />
                <span className="text-xs font-bold tracking-widest uppercase text-white/90">New Flavors</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7 }}
                className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter mb-10 leading-[0.85] drop-shadow-2xl uppercase text-white"
              >
                {heroSlides[currentSlide].title} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-orange-brand">{heroSlides[currentSlide].subtitle}</span> <br/>
                {heroSlides[currentSlide].suffix}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-lg md:text-xl text-white/85 font-medium mb-12 max-w-xl mr-auto leading-relaxed drop-shadow-lg text-balance"
              >
                {heroSlides[currentSlide].description}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-start"
              >
                <button 
                  onClick={() => setSelectedNutrition({name: makhanaProducts[currentSlide].name, nutrition: makhanaProducts[currentSlide].nutrition})}
                  className="px-10 py-4.5 bg-orange-brand text-white font-bold text-sm tracking-widest uppercase hover:bg-orange-dark hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-orange-brand/30 rounded-full"
                  data-testid="button-discover-flavor"
                >
                  Discover Flavor
                </button>
                <Link href="/products">
                  <button className="px-10 py-4.5 bg-white/10 text-white font-bold text-sm tracking-widest uppercase hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md border border-white/25 rounded-full" data-testid="button-view-all">
                    View All
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 z-30">
          <div className="flex gap-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-500 rounded-full ${
                  index === currentSlide 
                    ? "w-10 h-3 bg-orange-brand" 
                    : "w-3 h-3 bg-white/30 hover:bg-white/50"
                }`}
                data-testid={`button-slide-${index}`}
              />
            ))}
          </div>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 text-white/40" />
          </motion.div>
        </div>
      </motion.div>

      <section id="collection" className="py-32 md:py-40 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-green-brand/3 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-orange-brand/3 blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-8 mb-20 relative z-10">
          <FadeInWhenVisible>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-green-brand/10 pb-12">
              <div>
                <span className="text-xs font-bold tracking-[0.3em] text-orange-brand uppercase mb-4 block">Our Products</span>
                <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-green-dark">
                  The Collection
                </h2>
                <p className="text-muted-foreground text-lg max-w-lg mt-4 leading-relaxed">Curated flavors for every palate. Roasted to perfection, packed with purpose.</p>
              </div>
              <Link href="/products">
                <span className="group flex items-center gap-3 bg-green-brand text-white px-8 py-4 rounded-full transition-all duration-300 cursor-pointer hover:bg-green-dark hover:scale-105 active:scale-95 shadow-md shadow-green-brand/20" data-testid="link-view-all-products">
                  <span className="text-xs font-bold tracking-widest uppercase">View All Products</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
            </div>
          </FadeInWhenVisible>
        </div>

        <div className="relative w-full">
          <div className="flex gap-8 w-max animate-marquee pl-6 py-4">
            {[...makhanaProducts, ...seedProducts, ...makhanaProducts, ...seedProducts].map((product, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -12, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})}
                className="group relative overflow-hidden rounded-3xl border border-green-brand/8 shadow-md hover:shadow-2xl hover:shadow-green-brand/10 transition-all duration-500 bg-cream-light min-w-[340px] max-w-[340px] flex-shrink-0 cursor-pointer"
                data-testid={`card-product-${i}`}
              >
                <div className="aspect-[4/5] relative flex items-center justify-center overflow-hidden">
                  <div className={`absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-700 ${product.bg}`} />
                  <div className="absolute top-5 left-0 w-full flex justify-center z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
                    <div className="text-[10px] font-black tracking-[0.3em] text-green-dark uppercase px-4 py-2 rounded-full border border-green-brand/15 bg-cream-light/90 backdrop-blur-md shadow-sm">HSNACK</div>
                  </div>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-auto object-contain drop-shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-2 z-10"
                  />
                </div>
                <div className="p-8 pt-4 relative text-center">
                  <h3 className="text-xl font-bold font-serif text-green-dark mb-2 group-hover:text-orange-brand transition-colors duration-300" data-testid={`text-product-name-${i}`}>{product.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 px-2 leading-relaxed">{product.description}</p>
                  <div className="mt-5 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-orange-brand uppercase tracking-widest">
                      View Nutrition <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-hsnack" className="py-32 md:py-40 bg-green-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[200px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[200px] pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-8 relative z-10">
          <FadeInWhenVisible>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-xs font-bold tracking-[0.3em] text-orange-300/80 uppercase mb-4 block">Why Choose Us</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Engineered for <span className="text-orange-300">Health</span></h2>
              <p className="text-lg text-white/60 leading-relaxed">
                We believe snacking shouldn't be a compromise. That's why we've perfected the art of roasting, eliminating the need for frying while keeping the crunch you crave.
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {[
              { title: "Roast, Not Fried", desc: "Zero oil absorption, maximum crunch. Our slow-roasting technique preserves nutrients while delivering an unbeatable texture.", icon: Leaf, color: "text-emerald-300", bg: "bg-emerald-500/10" },
              { title: "Farm to Pack", desc: "Sourced directly from trusted farmers in Bihar. Only premium grade makhana makes the cut — triple-sorted for quality.", icon: Shield, color: "text-orange-300", bg: "bg-orange-500/10" },
              { title: "Clean Label", desc: "No hidden nasties or artificial preservatives. Just honest ingredients you can read and understand on every pack.", icon: Sparkles, color: "text-amber-300", bg: "bg-amber-500/10" }
            ].map((item, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.1}>
                <motion.div 
                  whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                  className="bg-white/5 backdrop-blur-sm p-10 md:p-12 rounded-3xl border border-white/8 hover:border-white/15 transition-all duration-500 text-center group hover:bg-white/8"
                >
                  <div className={`${item.bg} ${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 tracking-wide">{item.title}</h3>
                  <p className="text-white/50 leading-relaxed text-[15px]">{item.desc}</p>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-green-dark pt-24 pb-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-brand/40 to-transparent" />
        
        <div className="container mx-auto px-6 md:px-8 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20 mb-20">
            <div className="md:col-span-5">
              <div className="mb-8">
                <h2 className="text-2xl font-black italic tracking-tight text-white leading-none">HSNACK</h2>
                <p className="text-[9px] font-bold tracking-[0.2em] text-white/40 uppercase mt-1">By Hara Foods & Nutrition</p>
              </div>
              <p className="text-white/50 text-base leading-relaxed max-w-sm mb-10">
                Building a healthier India, one bite at a time. We believe in the power of real food, honest ingredients, and sustainable sourcing.
              </p>
              <div className="flex gap-3">
                {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-orange-brand hover:border-orange-brand hover:text-white hover:scale-110 active:scale-95 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Company</h4>
              <ul className="space-y-4">
                {[
                  { label: "Our Story", href: "/about" },
                  { label: "Why HSnack", href: "/why-hsnack" },
                  { label: "Products", href: "/products" },
                  { label: "Partner With Us", href: "/partnerships" },
                  { label: "Contact", href: "/contact" }
                ].map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="text-white/40 hover:text-orange-300 hover:translate-x-1 inline-block transition-all duration-300 text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="md:col-span-4">
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Stay Updated</h4>
              <p className="text-white/40 mb-6 text-sm leading-relaxed">Subscribe to our newsletter for new flavor drops, health tips, and exclusive offers.</p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3" data-testid="form-newsletter">
                <input 
                  type="email" 
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/25 focus:outline-none focus:border-orange-brand/40 focus:bg-white/8 transition-all duration-300 text-sm"
                  data-testid="input-newsletter-email"
                />
                <button type="submit" className="bg-orange-brand text-white font-bold uppercase tracking-widest py-4 rounded-2xl hover:bg-orange-dark active:scale-[0.98] transition-all duration-300 shadow-md shadow-orange-brand/20 text-sm" data-testid="button-newsletter-subscribe">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/25 text-sm">
              &copy; {new Date().getFullYear()} Hara Foods & Nutrition Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex gap-8 text-white/25 text-sm">
              <a href="#" className="hover:text-white/60 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-white/60 transition-colors duration-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
