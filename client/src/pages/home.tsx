import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Leaf, Heart, ShieldCheck, Sun, Star, MapPin, Flame, Droplets, Mail, Phone, Instagram, Linkedin, Twitter, CheckCircle2, X } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import heroVideo from "../assets/videos/hero-bg.mp4";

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
  "/images/hero-ingredients.png",
  "/images/hero-1.png",
  "/images/hero-2.png",
  "/images/hero-3.png",
  "/images/hero-4.png"
];

const makhanaProducts = [
  {
    name: "Zesty Peri Peri",
    description: "A bold, citrus-spiced blend for active palates.",
    image: "/images/makhana-peri.png",
    bg: "bg-orange-50",
    nutrition: {
      calories: "120 kcal",
      protein: "4g",
      fat: "5g",
      carbs: "18g",
      fiber: "2g"
    }
  },
  {
    name: "Tangy Tomato",
    description: "Sun-dried tomato extract with a sweet-sour balance.",
    image: "/images/makhana-tomato.png",
    bg: "bg-red-50",
    nutrition: {
      calories: "115 kcal",
      protein: "3.5g",
      fat: "4.5g",
      carbs: "19g",
      fiber: "2g"
    }
  },
  {
    name: "Minty Pudina",
    description: "Refreshing dried mint leaves with black salt.",
    image: "/images/makhana-pudina.png",
    bg: "bg-emerald-50",
    nutrition: {
      calories: "110 kcal",
      protein: "4g",
      fat: "4g",
      carbs: "18g",
      fiber: "2.5g"
    }
  }
];

const seedProducts = [
  { 
    name: "Flaxseeds", 
    image: "/images/seed-flax.png",
    nutrition: {
      calories: "150 kcal",
      protein: "5g",
      fat: "12g",
      carbs: "8g",
      fiber: "8g"
    }
  },
  { 
    name: "Chia Seeds", 
    image: "/images/seed-chia.png",
    nutrition: {
      calories: "140 kcal",
      protein: "4.5g",
      fat: "9g",
      carbs: "12g",
      fiber: "10g"
    }
  },
  { 
    name: "Hemp Seeds", 
    image: "/images/seed-hemp.png",
    nutrition: {
      calories: "160 kcal",
      protein: "10g",
      fat: "13g",
      carbs: "2g",
      fiber: "1g"
    }
  },
  { 
    name: "Sesame Seeds", 
    image: "/images/seed-sesame.png",
    nutrition: {
      calories: "160 kcal",
      protein: "5g",
      fat: "14g",
      carbs: "6g",
      fiber: "3g"
    }
  },
  { 
    name: "Pumpkin Seeds", 
    image: "/images/seed-pumpkin.png",
    nutrition: {
      calories: "170 kcal",
      protein: "9g",
      fat: "14g",
      carbs: "4g",
      fiber: "2g"
    }
  },
  { 
    name: "Sunflower Seeds", 
    image: "/images/seed-sunflower.png",
    nutrition: {
      calories: "165 kcal",
      protein: "6g",
      fat: "14g",
      carbs: "6g",
      fiber: "3g"
    }
  },
  { 
    name: "Super 7 Mix", 
    image: "/images/product-seeds.png", 
    isMix: true,
    nutrition: {
      calories: "155 kcal",
      protein: "7g",
      fat: "12g",
      carbs: "7g",
      fiber: "5g"
    }
  }
];

const heroSlides = [
  {
    title: "ZESTY",
    subtitle: "PERI PERI",
    suffix: "CRUNCH",
    description: "Experience the perfect collision of roasted crunch and bold spices. The snack that swings between healthy and addictive.",
    color: "text-orange-500",
    bgColor: "bg-orange-500",
    shadowColor: "shadow-orange-500/30",
    image: "/images/hsnack-packet-peri.png",
    accent1: "bg-orange-500/20",
    accent2: "bg-yellow-500/20"
  },
  {
    title: "TANGY",
    subtitle: "TOMATO",
    suffix: "TWIST",
    description: "Sun-ripened tomatoes meet a hint of sweetness. A nostalgic yet modern flavor that keeps you coming back.",
    color: "text-red-500",
    bgColor: "bg-red-500",
    shadowColor: "shadow-red-500/30",
    image: "/images/hsnack-packet-tomato.png",
    accent1: "bg-red-500/20",
    accent2: "bg-orange-500/20"
  },
  {
    title: "MINTY",
    subtitle: "PUDINA",
    suffix: "BREEZE",
    description: "Cool mint leaves blended with zesty black salt. A refreshing crunch that cleanses the palate.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500",
    shadowColor: "shadow-emerald-500/30",
    image: "/images/hsnack-packet-pudina.png",
    accent1: "bg-emerald-500/20",
    accent2: "bg-teal-500/20"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<"makhana" | "seeds">("makhana");
  const [selectedNutrition, setSelectedNutrition] = useState<{name: string, nutrition: any} | null>(null);
  const { toast } = useToast();
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setContactForm({ name: "", email: "", message: "" });
      toast({
        title: "Enquiry Sent",
        description: "We have received your message and will get back to you via email shortly.",
      });
      
      // Open mail client
      window.location.href = `mailto:rvijayar5996@gmail.com?subject=Enquiry from ${contactForm.name}&body=${encodeURIComponent(contactForm.message + "\n\nFrom: " + contactForm.email)}`;
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      
      {/* Nutrition Modal */}
      <AnimatePresence>
        {selectedNutrition && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNutrition(null)}
              className="fixed inset-0 bg-black/60 z-[80] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-sm h-fit bg-white z-[90] p-8 shadow-2xl rounded-sm border border-primary/10"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-primary font-serif">{selectedNutrition.name}</h3>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">Nutrition Facts</p>
                </div>
                <button onClick={() => setSelectedNutrition(null)} className="p-1 hover:bg-secondary/20 rounded-full transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="font-bold text-foreground">Calories</span>
                  <span className="font-mono text-primary">{selectedNutrition.nutrition.calories}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-muted-foreground">Protein</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.protein}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-muted-foreground">Total Fat</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.fat}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-muted-foreground">Carbohydrates</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.carbs}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-muted-foreground">Dietary Fiber</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.fiber}</span>
                </div>
              </div>
              
              <div className="mt-8">
                <button 
                  onClick={() => setSelectedNutrition(null)}
                  className="w-full bg-primary text-primary-foreground py-3 text-xs font-bold tracking-widest uppercase hover:bg-primary/90 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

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
            <a href="#collection" className="hover:text-primary transition-colors">Products</a>
            <a href="#belief" className="hover:text-primary transition-colors">Why HSnack</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <a href="#partner" className="hidden sm:block bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-bold tracking-wide uppercase hover:bg-primary/90 transition-colors shadow-sm">
              Partner With Us
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
        
        <div className="container mx-auto px-6 relative z-20 h-full flex flex-col md:flex-row items-center justify-center gap-12 pt-20">
          {/* Text Content */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="flex-1 text-center md:text-left text-white"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6"
              >
                <span className={`w-2 h-2 rounded-full animate-pulse ${heroSlides[currentSlide].bgColor}`} />
                <span className="text-xs font-bold tracking-widest uppercase">New Flavors</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter mb-6 leading-[0.9] drop-shadow-2xl uppercase">
                {heroSlides[currentSlide].title} <br/>
                <span className={heroSlides[currentSlide].color}>{heroSlides[currentSlide].subtitle}</span> <br/>
                {heroSlides[currentSlide].suffix}
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 font-medium mb-8 max-w-xl leading-relaxed drop-shadow-md">
                {heroSlides[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a 
                  href="#collection" 
                  className={`px-8 py-4 ${heroSlides[currentSlide].bgColor} text-white font-black text-sm tracking-widest uppercase hover:brightness-110 transition-all shadow-lg ${heroSlides[currentSlide].shadowColor} rounded-full`}
                >
                  Shop Now
                </a>
                <a 
                  href="#seeds-hero" 
                  className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 font-bold text-sm tracking-widest uppercase hover:bg-white/20 transition-colors rounded-full"
                >
                  Explore Seeds
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Swinging Product */}
          <div className="flex-1 relative flex items-center justify-center h-full max-h-[80vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, rotate: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  rotate: [5, -5, 5],
                  scale: 1,
                  y: [0, -20, 0]
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ 
                  opacity: { duration: 0.5 },
                  scale: { duration: 0.5 },
                  rotate: {
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut",
                    delay: 0.5
                  },
                  y: {
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                    delay: 0.5
                  }
                }}
                className="relative z-20 origin-top"
                style={{ transformOrigin: "top center" }}
              >
                <img 
                  src={heroSlides[currentSlide].image} 
                  alt={heroSlides[currentSlide].subtitle} 
                  className="w-full max-w-md object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                />
                
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -30, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className={`absolute -top-10 -right-10 w-16 h-16 ${heroSlides[currentSlide].accent1} backdrop-blur-md rounded-full`}
                />
                 <motion.div 
                  animate={{ y: [0, 40, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className={`absolute -bottom-10 -left-10 w-24 h-24 ${heroSlides[currentSlide].accent2} backdrop-blur-md rounded-full`}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide 
                  ? "bg-white scale-125" 
                  : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Seeds Hero Section */}
      <section id="seeds-hero" className="relative h-screen flex items-center overflow-hidden bg-[#F5F5F0]">
         <div className="container mx-auto px-6 relative z-20 h-full flex flex-col-reverse md:flex-row items-center justify-center gap-12">
            
            <div className="flex-1 relative flex items-center justify-center h-full max-h-[80vh]">
              <motion.img
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                src="/images/hero-seeds-mix.png"
                alt="Premium Seeds"
                className="w-full max-w-xl object-contain drop-shadow-2xl"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
               <motion.div
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
               >
                 <span className="text-sm font-bold tracking-[0.3em] text-primary uppercase block mb-4">Pure & Raw</span>
                 <h2 className="text-5xl md:text-7xl font-serif font-black text-primary mb-6 leading-tight">
                   The Power of <br/>
                   <span className="italic text-emerald-600">Living Seeds.</span>
                 </h2>
                 <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
                   Packed with omega-3s, protein, and vital minerals. Our seeds are raw, unsalted, and uncompromised. The ultimate fuel for your daily rhythm.
                 </p>
                 <a 
                   href="#collection" 
                   onClick={() => setActiveTab("seeds")}
                   className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all rounded-sm"
                 >
                   Shop Seeds Collection
                   <ArrowRight className="w-5 h-5" />
                 </a>
               </motion.div>
            </div>
         </div>
      </section>

      {/* Bridging the Nutrition Gap */}
      <section id="belief" className="py-32 bg-background">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-primary mb-8">
            Bridging the Nutrition Gap.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            As India faces a growing challenge with lifestyle diseases and processed-food dependence, the shift toward preventive healthcare has never been more urgent. HSnack responds with clean, nutrient-dense staples that replace empty calories with high-satiety fuel.
          </p>
        </div>
      </section>

      {/* Engineered for Trust */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold tracking-[0.2em] text-primary uppercase mb-4">The HSnack Advantage</h3>
            <h2 className="text-4xl md:text-5xl font-sans font-black italic tracking-tight text-primary">
              ENGINEERED FOR TRUST.
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-none border border-border/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center text-primary mb-6">
                <MapPin className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">Premium Sourcing</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Bihar's Jumbo Grade Makhana yield, triple-sorted for size and purity.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-none border border-border/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center text-primary mb-6">
                <Flame className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">Roasted Integrity</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Slow-roasted at controlled temperatures. Zero frying. Zero palm oil.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-none border border-border/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center text-primary mb-6">
                <Droplets className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">Olive Oil Based</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Seasoned using premium olive oil solely for flavoring adherence.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 rounded-none border border-border/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center text-primary mb-6">
                <ShieldCheck className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">Honest Labeling</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Complete transparency. No hidden preservatives or artificial additives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Collection */}
      <section id="collection" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <h2 className="text-4xl md:text-6xl font-sans font-black tracking-tight text-primary uppercase italic">
              The Collection.
            </h2>
            
            <div className="flex bg-secondary/20 p-1 rounded-sm">
              <button 
                onClick={() => setActiveTab("makhana")}
                className={`px-8 py-3 text-sm font-bold tracking-widest uppercase rounded-sm transition-all ${activeTab === "makhana" ? "bg-white shadow-sm text-primary" : "text-muted-foreground hover:text-primary"}`}
              >
                Roasted Makhana
              </button>
              <button 
                onClick={() => setActiveTab("seeds")}
                className={`px-8 py-3 text-sm font-bold tracking-widest uppercase rounded-sm transition-all ${activeTab === "seeds" ? "bg-white shadow-sm text-primary" : "text-muted-foreground hover:text-primary"}`}
              >
                Seeds & Mixes
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "makhana" ? (
              <motion.div 
                key="makhana"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Grid for other flavors */}
                <div className="flex flex-wrap justify-center gap-6">
                  {makhanaProducts.map((product, i) => (
                    <div key={i} className="group w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(25%-1.5rem)] max-w-sm">
                      <div className={`aspect-[4/5] ${product.bg} flex items-center justify-center p-8 mb-6 transition-transform duration-500 group-hover:-translate-y-2`}>
                        <div className="relative w-full h-full bg-white shadow-sm flex flex-col items-center justify-center p-6 text-center">
                           <div className="absolute top-6 text-center w-full">
                             <div className="text-[10px] font-bold tracking-widest mb-1">HSNACK</div>
                             <div className="text-[8px] tracking-wider text-muted-foreground">BY HARA FOODS</div>
                           </div>
                           <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-40 h-40 object-contain my-auto drop-shadow-xl saturate-[1.1] brightness-105 scale-110"
                          />
                          <div className="absolute bottom-6 text-center w-full">
                            <div className="text-[10px] font-bold tracking-widest uppercase opacity-40">Roasted Makhana</div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary mb-2">{product.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4 min-h-[40px]">{product.description}</p>
                        <div className="flex gap-4">
                          <button onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})} className="text-xs font-bold tracking-widest text-primary uppercase border border-primary px-6 py-2 hover:bg-primary hover:text-white transition-all">
                            View Nutrition
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="seeds"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6"
              >
                {seedProducts.map((product, i) => (
                  <div key={i} className={`group ${product.isMix ? 'col-span-2 md:col-span-2' : ''}`}>
                    <div className="aspect-square bg-secondary/10 mb-4 overflow-hidden relative">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 saturate-[1.2]"
                      />
                      {product.isMix && (
                         <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                           Bestseller
                         </div>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-1">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3">Premium Raw Seeds</p>
                    <button onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})} className="text-[10px] font-bold tracking-widest text-primary uppercase border border-primary px-4 py-1.5 hover:bg-primary hover:text-white transition-colors">
                      View Nutrition
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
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

      {/* Partner Section */}
      <section id="partner" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h2 className="text-5xl md:text-7xl font-sans font-black italic tracking-tight mb-8 leading-[0.9]">
              PARTNERSHIPS & <br/>BULK ORDERS.
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl leading-relaxed">
              Join the HSnack network. We serve corporate pantries, gyms, institutions, and retail partners across India with custom healthy snacking solutions.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full border border-primary-foreground/30 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                </div>
                <span className="font-bold tracking-widest text-sm uppercase">Corporate Gifting</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full border border-primary-foreground/30 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                </div>
                <span className="font-bold tracking-widest text-sm uppercase">Gyms & Cafes</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full border border-primary-foreground/30 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                </div>
                <span className="font-bold tracking-widest text-sm uppercase">Institutional Supply</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full border border-primary-foreground/30 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                </div>
                <span className="font-bold tracking-widest text-sm uppercase">Retail Partnerships</span>
              </div>
            </div>
            
            <a href="#contact" className="bg-white text-primary px-10 py-4 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-secondary transition-colors inline-block">
              Partner With Us
            </a>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
               <h2 className="text-4xl md:text-5xl font-sans font-black italic tracking-tight text-primary mb-8">
                 CONTACT OUR TEAM.
               </h2>
               <p className="text-lg text-muted-foreground mb-12 max-w-md">
                 For sales enquiries, bulk orders, or product support, reach out to our headquarters.
               </p>
               
               <div className="space-y-8">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary">
                     <Mail className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Email Us</div>
                     <a href="mailto:rvijayar5996@gmail.com" className="text-lg font-medium text-foreground hover:text-primary transition-colors">rvijayar5996@gmail.com</a>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary">
                     <Phone className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Call Us</div>
                     <a href="tel:+919743915394" className="text-lg font-medium text-foreground hover:text-primary transition-colors">+91 9743915394</a>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary">
                     <MapPin className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Visit Us</div>
                     <p className="text-lg font-medium text-foreground">BANGALORE, INDIA</p>
                   </div>
                 </div>
               </div>

               <div className="mt-12">
                 <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-4">Follow Us</div>
                 <div className="flex gap-4">
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Instagram className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Linkedin className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Twitter className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Phone className="w-5 h-5" />
                   </a>
                 </div>
               </div>
            </div>
            
            <div className="lg:w-1/2 bg-white p-10 border border-border/40 shadow-sm">
               <form onSubmit={handleContactSubmit} className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Full Name</label>
                     <input 
                       type="text" 
                       required
                       value={contactForm.name}
                       onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                       className="w-full border-b border-border py-2 focus:outline-none focus:border-primary transition-colors bg-transparent"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Email Address</label>
                     <input 
                       type="email" 
                       required
                       value={contactForm.email}
                       onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                       className="w-full border-b border-border py-2 focus:outline-none focus:border-primary transition-colors bg-transparent"
                     />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Message</label>
                   <textarea 
                     rows={4}
                     required
                     value={contactForm.message}
                     onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                     className="w-full border-b border-border py-2 focus:outline-none focus:border-primary transition-colors bg-transparent resize-none"
                   ></textarea>
                 </div>
                 <button 
                   type="submit" 
                   disabled={isSubmitting}
                   className="w-full bg-primary text-primary-foreground py-4 text-sm font-bold tracking-widest uppercase hover:bg-primary/90 transition-colors disabled:opacity-70"
                 >
                   {isSubmitting ? "Sending..." : "Send Enquiry"}
                 </button>
               </form>
            </div>
          </div>
        </div>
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
                <li><a href="#contact" className="hover:text-primary">Contact</a></li>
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