import { NavigationMenu } from "@/components/navigation-menu";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, Instagram, Linkedin, Twitter, Mail, Leaf, Shield, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import heroVideo from "../assets/videos/hero-bg.mp4";

const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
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
    longDescription: "Nostalgia in every bite. Sun-ripened tomatoes blended with a secret mix of aromatic spices. Sweet, savory, and impossibly tangy \u2013 a timeless classic reinvented.",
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
    <div className="min-h-screen bg-cream text-foreground overflow-x-hidden selection:bg-green-brand/20 font-sans">
      
      <AnimatePresence>
        {selectedNutrition && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNutrition(null)}
              className="fixed inset-0 bg-black/40 z-[80] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-sm h-fit bg-cream-light z-[90] p-8 shadow-2xl rounded-2xl border border-green-brand/20"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-green-dark font-serif">{selectedNutrition.name}</h3>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">Nutrition Facts</p>
                </div>
                <button onClick={() => setSelectedNutrition(null)} className="p-2 hover:bg-green-brand/10 rounded-full transition-colors" data-testid="button-close-nutrition">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              <div className="space-y-3">
                {[
                  { label: "Calories", value: selectedNutrition.nutrition.calories, highlight: true },
                  { label: "Protein", value: selectedNutrition.nutrition.protein },
                  { label: "Total Fat", value: selectedNutrition.nutrition.fat },
                  { label: "Carbohydrates", value: selectedNutrition.nutrition.carbs },
                  { label: "Dietary Fiber", value: selectedNutrition.nutrition.fiber },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-border">
                    <span className={item.highlight ? "font-bold text-foreground" : "text-muted-foreground"}>{item.label}</span>
                    <span className={`font-mono font-bold ${item.highlight ? "text-orange-brand" : "text-foreground"}`}>{item.value}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <button 
                  onClick={() => setSelectedNutrition(null)}
                  className="w-full bg-green-brand text-white py-3.5 text-xs font-bold tracking-widest uppercase hover:bg-green-dark transition-all rounded-xl"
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

      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-orange-900/50 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-orange-950/80 via-orange-900/20 to-transparent z-10" />
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-70">
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
        
        <div className="container mx-auto px-6 relative z-20 h-full flex flex-col justify-center pt-24">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mr-auto text-left"
            >
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 mb-8"
              >
                <span className="w-2 h-2 rounded-full animate-pulse bg-orange-brand" />
                <span className="text-xs font-bold tracking-widest uppercase text-white">New Flavors</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter mb-8 leading-[0.85] drop-shadow-2xl uppercase text-white">
                {heroSlides[currentSlide].title} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-orange-brand">{heroSlides[currentSlide].subtitle}</span> <br/>
                {heroSlides[currentSlide].suffix}
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 font-medium mb-10 max-w-2xl mr-auto leading-relaxed drop-shadow-lg text-balance">
                {heroSlides[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 justify-start">
                <button 
                  onClick={() => setSelectedNutrition({name: makhanaProducts[currentSlide].name, nutrition: makhanaProducts[currentSlide].nutrition})}
                  className="px-10 py-5 bg-orange-brand text-white font-black text-sm tracking-widest uppercase hover:bg-orange-dark hover:scale-105 transition-all shadow-xl rounded-full"
                  data-testid="button-discover-flavor"
                >
                  Discover Flavor
                </button>
                <Link href="/products">
                  <button className="px-10 py-5 bg-white/15 text-white font-black text-sm tracking-widest uppercase hover:bg-white/25 hover:scale-105 transition-all backdrop-blur-md border border-white/30 rounded-full" data-testid="button-view-all">
                    View All
                  </button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-30">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide 
                  ? "w-12 bg-orange-brand scale-100" 
                  : "w-3 bg-white/40 hover:bg-white/60"
              } h-3 rounded-full`}
              data-testid={`button-slide-${index}`}
            />
          ))}
        </div>
      </section>

      <section id="collection" className="py-28 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-green-brand/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-orange-brand/5 blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 mb-16 relative z-10">
          <FadeInWhenVisible>
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-green-brand/15 pb-10">
              <div>
                <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-green-dark mb-4">
                  The Collection
                </h2>
                <p className="text-muted-foreground text-lg max-w-lg">Curated flavors for every palate. Roasted to perfection.</p>
              </div>
              <Link href="/products">
                <span className="group flex items-center gap-3 bg-green-brand/10 hover:bg-green-brand/20 border border-green-brand/20 px-8 py-4 rounded-full transition-all cursor-pointer" data-testid="link-view-all-products">
                  <span className="text-sm font-bold tracking-widest uppercase text-green-dark">View All Products</span>
                  <ArrowRight className="w-5 h-5 text-green-brand group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </FadeInWhenVisible>
        </div>

        <div className="relative w-full space-y-12">
          <div className="flex gap-8 w-max animate-marquee pl-6 py-8">
            {[...makhanaProducts, ...seedProducts, ...makhanaProducts, ...seedProducts].map((product, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -15, scale: 1.02 }}
                onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})}
                className="group relative overflow-hidden rounded-3xl border border-green-brand/10 shadow-lg hover:shadow-xl transition-all duration-500 bg-cream-light min-w-[360px] max-w-[360px] flex-shrink-0 cursor-pointer"
                data-testid={`card-product-${i}`}
              >
                <div className="aspect-[4/5] relative flex items-center justify-center overflow-hidden p-0">
                  <div className={`absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500 ${product.bg}`} />
                  <div className="absolute top-6 left-0 w-full flex justify-center z-10 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="text-[10px] font-black tracking-[0.3em] text-green-dark uppercase px-4 py-2 rounded-full border border-green-brand/20 bg-cream-light/80 backdrop-blur-md">HSNACK</div>
                  </div>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-auto object-contain drop-shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 z-10"
                  />
                </div>
                <div className="p-8 relative text-center">
                  <h3 className="text-2xl font-bold font-serif text-green-dark mb-3 group-hover:text-orange-brand transition-colors" data-testid={`text-product-name-${i}`}>{product.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 px-4 leading-relaxed">{product.description}</p>
                  <div className="mt-5 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <span className="text-xs font-bold text-orange-brand uppercase tracking-widest border-b border-orange-brand pb-1">View Nutrition</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-hsnack" className="py-28 bg-green-dark relative">
        <div className="container mx-auto px-6">
          <FadeInWhenVisible>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Engineered for <span className="text-orange-300">Health</span></h2>
              <p className="text-xl text-white/70 leading-relaxed">
                We believe snacking shouldn't be a compromise. That's why we've perfected the art of roasting, eliminating the need for frying while keeping the crunch you crave.
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Roast, Not Fried", desc: "Zero oil absorption, maximum crunch. Our slow-roasting technique preserves nutrients.", icon: Leaf, color: "text-emerald-300" },
              { title: "Farm to Pack", desc: "Sourced directly from trusted farmers in Bihar. Premium grade makhana only.", icon: Shield, color: "text-orange-300" },
              { title: "Clean Label", desc: "No hidden nasties or artificial preservatives. Honest ingredients you can read.", icon: Sparkles, color: "text-amber-300" }
            ].map((item, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.15}>
                <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:border-orange-300/30 transition-all text-center group hover:bg-white/10">
                  <div className={`${item.color} mb-6 inline-block`}>
                    <item.icon className="w-12 h-12 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-green-dark pt-20 pb-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-brand via-orange-brand to-green-brand opacity-60" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20 mb-16">
            <div className="md:col-span-5">
              <img src="/images/hsnack-logo.png" alt="HSNACK - Hara Foods & Nutrition" className="h-14 w-auto object-contain mb-6" />
              <p className="text-white/60 text-lg leading-relaxed max-w-sm mb-8">
                Building a healthier India, one bite at a time. We believe in the power of real food, honest ingredients, and sustainable sourcing.
              </p>
              <div className="flex gap-3">
                {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-11 h-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:bg-orange-brand hover:border-orange-brand hover:text-white hover:scale-110 transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="font-bold text-white mb-6 tracking-widest uppercase text-xs">Company</h4>
              <ul className="space-y-3 text-white/50">
                <li><a href="/about" className="hover:text-orange-300 transition-colors">Our Story</a></li>
                <li><a href="/why-hsnack" className="hover:text-orange-300 transition-colors">Why HSnack</a></li>
                <li><a href="/products" className="hover:text-orange-300 transition-colors">Products</a></li>
                <li><a href="/partnerships" className="hover:text-orange-300 transition-colors">Partner With Us</a></li>
                <li><a href="/contact" className="hover:text-orange-300 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div className="md:col-span-4">
              <h4 className="font-bold text-white mb-6 tracking-widest uppercase text-xs">Stay Updated</h4>
              <p className="text-white/50 mb-5">Subscribe to our newsletter for new flavor drops and health tips.</p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3" data-testid="form-newsletter">
                <input 
                  type="email" 
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border border-white/15 rounded-xl px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-orange-brand/50 transition-colors"
                  data-testid="input-newsletter-email"
                />
                <button type="submit" className="bg-orange-brand text-white font-bold uppercase tracking-widest py-3.5 rounded-xl hover:bg-orange-dark transition-colors" data-testid="button-newsletter-subscribe">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-sm">
              &copy; {new Date().getFullYear()} Hara Foods & Nutrition Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex gap-6 text-white/30 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
