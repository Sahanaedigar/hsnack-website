import { NavigationMenu } from "@/components/navigation-menu";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Leaf, Heart, ShieldCheck, Sun, Star, MapPin, Flame, Droplets, Mail, Phone, Instagram, Linkedin, Twitter, CheckCircle2, X } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import heroVideo from "../assets/videos/hero-bg.mp4";
import brandVideo from "../assets/videos/hsnack-ad.mp4";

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

const POP_SOUND = "https://www.orangefreesounds.com/wp-content/uploads/2014/09/Pop-sound-effect.mp3";

const SWISH_SOUND = "https://www.orangefreesounds.com/wp-content/uploads/2016/12/Swish-sound-effect.mp3";

  const makhanaProducts = [
  {
    name: "Zesty Peri Peri",
    description: "A bold, citrus-spiced blend for active palates.",
    longDescription: "A fiery dance of African Bird's Eye Chili and zesty lemon. Perfectly balanced for those who crave a spicy kick without the burn. The ultimate guilt-free party starter.",
    image: "/images/hsnack-packet-peri.png",
    bg: "bg-orange-50",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"],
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
    longDescription: "Nostalgia in every bite. Sun-ripened tomatoes blended with a secret mix of aromatic spices. Sweet, savory, and impossibly tangy – a timeless classic reinvented.",
    image: "/images/hsnack-packet-tomato.png",
    bg: "bg-red-50",
    benefits: ["Low Fat", "No Artificial Color", "115 Kcal"],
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
    longDescription: "Cooling Himalayas mint meets zestful black salt. A refreshing palate cleanser that transforms snacking into a rejuvenating experience. Crisp, light, and aromatically soothing.",
    image: "/images/hsnack-packet-pudina.png",
    bg: "bg-emerald-50",
    benefits: ["Low Fat", "No Artificial Color", "110 Kcal"],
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
    image: "/images/hsnack-packet-flax.png",
    bg: "bg-amber-50",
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
    image: "/images/hsnack-packet-chia.png",
    bg: "bg-slate-50",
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
    image: "/images/hsnack-packet-hemp.png",
    bg: "bg-green-50",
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
    image: "/images/hsnack-packet-sesame.png",
    bg: "bg-yellow-50",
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
    image: "/images/hsnack-packet-pumpkin.png",
    bg: "bg-emerald-50",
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
    image: "/images/hsnack-packet-sunflower.png",
    bg: "bg-yellow-50",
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
    image: "/images/hsnack-packet-mix.png", 
    bg: "bg-blue-50",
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
    image: "/images/hsnack-packet-peri-hero.png",
    accent1: "bg-orange-500/20",
    accent2: "bg-yellow-500/20",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"]
  },
  {
    title: "TANGY",
    subtitle: "TOMATO",
    suffix: "TWIST",
    description: "Sun-ripened tomatoes meet a hint of sweetness. A nostalgic yet modern flavor that keeps you coming back.",
    color: "text-red-500",
    bgColor: "bg-red-500",
    shadowColor: "shadow-red-500/30",
    image: "/images/hsnack-packet-tomato-hero.png",
    accent1: "bg-red-500/20",
    accent2: "bg-orange-500/20",
    benefits: ["Low Fat", "No Artificial Color", "115 Kcal"]
  },
  {
    title: "MINTY",
    subtitle: "PUDINA",
    suffix: "BREEZE",
    description: "Cool mint leaves blended with zesty black salt. A refreshing crunch that cleanses the palate.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500",
    shadowColor: "shadow-emerald-500/30",
    image: "/images/hsnack-packet-pudina-hero.png",
    accent1: "bg-emerald-500/20",
    accent2: "bg-teal-500/20",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"]
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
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

  const playPop = () => {
    const audio = new Audio(POP_SOUND);
    audio.volume = 0.5;
    audio.play().catch(e => console.log("Audio play failed", e));
  };

  const playSwish = () => {
    const audio = new Audio(SWISH_SOUND);
    audio.volume = 0.2; // Lower volume for background effect
    audio.play().catch(e => console.log("Swish audio play failed", e));
  };

  useEffect(() => {
    // Play swish sound periodically during the swing animation
    const interval = setInterval(() => {
      playSwish();
    }, 3000); // Plays every 3 seconds (half of the 6s swing cycle)
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 font-sans">
      
      {/* Nutrition Modal */}
      <AnimatePresence>
        {selectedNutrition && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNutrition(null)}
              className="fixed inset-0 bg-black/80 z-[80] backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-sm h-fit bg-card z-[90] p-8 shadow-2xl rounded-xl border border-white/10"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground font-serif">{selectedNutrition.name}</h3>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">Nutrition Facts</p>
                </div>
                <button onClick={() => setSelectedNutrition(null)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="font-bold text-foreground">Calories</span>
                  <span className="font-mono text-primary font-bold">{selectedNutrition.nutrition.calories}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-muted-foreground">Protein</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.protein}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-muted-foreground">Total Fat</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.fat}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-muted-foreground">Carbohydrates</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.carbs}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-muted-foreground">Dietary Fiber</span>
                  <span className="font-mono text-foreground">{selectedNutrition.nutrition.fiber}</span>
                </div>
              </div>
              
              <div className="mt-8">
                <button 
                  onClick={() => setSelectedNutrition(null)}
                  className="w-full bg-primary text-primary-foreground py-4 text-xs font-black tracking-widest uppercase hover:bg-primary/90 transition-all rounded-lg"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <NavigationMenu />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-80"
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
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8 hover:bg-white/10 transition-colors cursor-default"
              >
                <span className={`w-2 h-2 rounded-full animate-pulse ${heroSlides[currentSlide].bgColor}`} />
                <span className="text-xs font-bold tracking-widest uppercase text-white/90">New Flavors</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter mb-8 leading-[0.85] drop-shadow-2xl uppercase">
                {heroSlides[currentSlide].title} <br/>
                <span className={heroSlides[currentSlide].color}>{heroSlides[currentSlide].subtitle}</span> <br/>
                {heroSlides[currentSlide].suffix}
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 font-medium mb-10 max-w-xl leading-relaxed drop-shadow-lg text-balance">
                {heroSlides[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button 
                  onClick={() => setSelectedNutrition({name: makhanaProducts[currentSlide].name, nutrition: makhanaProducts[currentSlide].nutrition})}
                  className={`px-10 py-5 ${heroSlides[currentSlide].bgColor} text-white font-black text-sm tracking-widest uppercase hover:brightness-110 hover:scale-105 transition-all shadow-xl ${heroSlides[currentSlide].shadowColor} rounded-full`}
                >
                  Discover Flavor
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Swinging Product */}
          <div className="flex-1 relative flex items-center justify-center h-full">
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
                className="w-full max-w-2xl object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10"
              >
                <img 
                  src={heroSlides[currentSlide].image} 
                  alt={heroSlides[currentSlide].subtitle} 
                  className="w-full h-auto object-contain max-h-[75vh]"
                />
                
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -30, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className={`absolute -top-10 -right-10 w-24 h-24 ${heroSlides[currentSlide].accent1} blur-3xl rounded-full`}
                />
                 <motion.div 
                  animate={{ y: [0, 40, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className={`absolute -bottom-10 -left-10 w-32 h-32 ${heroSlides[currentSlide].accent2} blur-3xl rounded-full`}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-30">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide 
                  ? "w-12 bg-white scale-100" 
                  : "w-3 bg-white/30 hover:bg-white/50"
              } h-3 rounded-full`}
            />
          ))}
        </div>
      </section>


      {/* The Collection */}
      <section id="collection" className="py-32 bg-background overflow-hidden relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 mb-20 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/5 pb-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-foreground mb-2">
                The Collection
              </h2>
              <p className="text-muted-foreground text-lg">Curated flavors for every palate.</p>
            </div>
            <Link href="/products">
              <span className="flex items-center gap-2 text-primary hover:text-white transition-colors cursor-pointer group">
                <span className="text-sm font-bold tracking-widest uppercase">View All Products</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>

        <div className="relative w-full space-y-12">
          {/* Marquee Row */}
          <div className="flex gap-8 w-max animate-marquee pl-6 py-4">
            {[...makhanaProducts, ...seedProducts, ...makhanaProducts, ...seedProducts].map((product, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -16, scale: 1.02 }}
                onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})}
                className={`group relative overflow-hidden rounded-3xl border border-white/5 shadow-2xl transition-all duration-500 bg-card min-w-[400px] max-w-[400px] flex-shrink-0 cursor-pointer`}
              >
                {/* Product Image Area */}
                <div className={`aspect-[4/5] ${product.bg} bg-opacity-10 relative flex items-center justify-center overflow-hidden p-0 transition-colors duration-500 group-hover:bg-opacity-20`}>
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/40" />
                  
                  {/* Branding Badge */}
                  <div className="absolute top-6 left-0 w-full flex justify-center z-10 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="text-[10px] font-black tracking-[0.3em] text-foreground uppercase px-3 py-1 rounded-full border border-foreground/10 bg-background/50 backdrop-blur-sm">HSnack Collection</div>
                  </div>

                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-auto object-contain drop-shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-6 z-10"
                  />
                </div>

                {/* Content Area */}
                <div className="p-8 relative text-center">
                  <h3 className="text-3xl font-bold font-serif text-foreground mb-3 group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 px-4">{product.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-24 border-t border-white/5 relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24">
            <div className="md:col-span-5">
              <div className="text-3xl font-serif font-bold tracking-tight text-white mb-8">
                HARA<span className="text-white/60 font-normal">FOODS</span>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-sm mb-8">
                Building a healthier India, one bite at a time. We believe in the power of real food, honest ingredients, and sustainable sourcing.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Company</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="/about" className="hover:text-primary transition-colors">Our Story</a></li>
                <li><a href="/why-hsnack" className="hover:text-primary transition-colors">Why HSnack</a></li>
                <li><a href="/products" className="hover:text-primary transition-colors">Products</a></li>
                <li><a href="/partnerships" className="hover:text-primary transition-colors">Partner With Us</a></li>
                <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div className="md:col-span-4">
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Stay Updated</h4>
              <p className="text-muted-foreground mb-6">Subscribe to our newsletter for new flavor drops and health tips.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 w-full focus:outline-none focus:border-primary transition-colors"
                />
                <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground/60">
            <p>&copy; 2026 HARA Foods & Nutrition Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Shipping & Returns</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}