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

const heroImages = [
  "/images/hero-ingredients.png",
  "/images/hero-1.png",
  "/images/hero-2.png",
  "/images/hero-3.png",
  "/images/hero-4.png"
];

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
    image: "/images/hsnack-packet-peri.png",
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
    image: "/images/hsnack-packet-tomato.png",
    accent1: "bg-red-500/20",
    accent2: "bg-orange-500/20",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"]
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
    accent2: "bg-teal-500/20",
    benefits: ["Low Fat", "No Artificial Color", "120 Kcal"]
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
            <Link href="/about" className="hover:text-primary transition-colors cursor-pointer">About Us</Link>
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
                <button 
                  onClick={() => setSelectedNutrition({name: makhanaProducts[currentSlide].name, nutrition: makhanaProducts[currentSlide].nutrition})}
                  className={`px-8 py-4 ${heroSlides[currentSlide].bgColor} text-white font-black text-sm tracking-widest uppercase hover:brightness-110 transition-all shadow-lg ${heroSlides[currentSlide].shadowColor} rounded-full`}
                >
                  Discover Flavor
                </button>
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
                  className="w-full max-w-3xl object-contain drop-shadow-2xl relative z-10 mix-blend-screen"
                />
                
                {/* Benefits on Swinging Pack - Simulated Print */}
                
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


      {/* Bridging the Nutrition Gap */}
      <section id="belief" className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-primary mb-8">
            Bridging the Nutrition Gap.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-16">
            As India faces a growing challenge with lifestyle diseases and processed-food dependence, the shift toward preventive healthcare has never been more urgent. HSnack responds with clean, nutrient-dense staples that replace empty calories with high-satiety fuel.
          </p>

          {/* Brand Video Section */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-primary/10 group cursor-pointer">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              controls
              className="w-full h-full object-cover"
            >
              <source src={brandVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Engineered for Trust */}
      <section className="py-32 bg-secondary/30 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h3 className="text-sm font-bold tracking-[0.3em] text-primary uppercase mb-4">The HSnack Advantage</h3>
            <h2 className="text-5xl md:text-6xl font-sans font-black italic tracking-tight text-primary">
              ENGINEERED FOR <span className="text-orange-600">TRUST.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { 
                icon: MapPin, 
                title: "Premium Sourcing", 
                text: "Bihar's Jumbo Grade Makhana yield, triple-sorted for size and purity.",
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              },
              { 
                icon: Flame, 
                title: "Roasted Integrity", 
                text: "Slow-roasted at controlled temperatures. Zero frying. Zero palm oil.",
                color: "text-orange-600",
                bg: "bg-orange-50"
              },
              { 
                icon: Droplets, 
                title: "Olive Oil Based", 
                text: "Seasoned using premium olive oil solely for flavoring adherence.",
                color: "text-yellow-600",
                bg: "bg-yellow-50"
              },
              { 
                icon: ShieldCheck, 
                title: "Honest Labeling", 
                text: "Complete transparency. No hidden preservatives or artificial additives.",
                color: "text-blue-600",
                bg: "bg-blue-50"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-xl border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 ${item.bg} rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500`} />
                <div className={`w-14 h-14 flex items-center justify-center ${item.bg} ${item.color} rounded-2xl mb-8 relative z-10 group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h4 className="text-lg font-bold tracking-wide uppercase text-primary mb-4 relative z-10">{item.title}</h4>
                <p className="text-base text-muted-foreground leading-relaxed relative z-10">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row gap-16 items-center">
             <div className="flex-1">
               <h2 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-primary mb-6">
                 Why Choose <br/>
                 <span className="text-orange-600 italic">Smart Snacking?</span>
               </h2>
               <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                 Most snacks are designed to be addictive, not nourishing. We flipped the script. See how HSnack stacks up against your average bag of chips.
               </p>
               
               <div className="space-y-6">
                 <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                   <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-primary">Nutrient Dense</h4>
                     <p className="text-sm text-muted-foreground">Packed with Protein, Magnesium, and Potassium.</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                   <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-primary">Clean Energy</h4>
                     <p className="text-sm text-muted-foreground">Sustained energy release without the crash.</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                   <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-primary">Guilt-Free</h4>
                     <p className="text-sm text-muted-foreground">Roasted, never fried. Zero trans fats.</p>
                   </div>
                 </div>
               </div>
             </div>
             
             <div className="flex-1 w-full">
               <div className="bg-secondary/20 rounded-2xl p-8 md:p-12 relative">
                 {/* Decorative comparison chart */}
                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                   <div className="grid grid-cols-3 bg-primary text-primary-foreground text-xs md:text-sm font-bold uppercase tracking-wider py-4 text-center">
                     <div className="col-span-1">Feature</div>
                     <div className="col-span-1 text-emerald-300">HSnack</div>
                     <div className="col-span-1 text-white/50">Fried Chips</div>
                   </div>
                   
                   {[
                     { feature: "Cooking Method", hsnack: "Slow Roasted", chips: "Deep Fried" },
                     { feature: "Fat Content", hsnack: "Low (Healthy Fats)", chips: "Very High" },
                     { feature: "Protein", hsnack: "High", chips: "Negligible" },
                     { feature: "Artificial Additives", hsnack: "None", chips: "Common" },
                     { feature: "Feeling", hsnack: "Light & Energized", chips: "Bloated" }
                   ].map((row, i) => (
                     <div key={i} className="grid grid-cols-3 border-b border-border/50 text-sm py-5 px-4 items-center">
                       <div className="font-bold text-primary">{row.feature}</div>
                       <div className="text-center font-bold text-emerald-600 bg-emerald-50 py-1 rounded-md">{row.hsnack}</div>
                       <div className="text-center text-muted-foreground">{row.chips}</div>
                     </div>
                   ))}
                 </div>
               </div>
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
                {/* Feature Card Layout for Makhana */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {makhanaProducts.map((product, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={{ y: -12 }}
                      onViewportEnter={() => playPop()}
                      className={`group relative overflow-hidden rounded-2xl border border-border/50 shadow-sm hover:shadow-2xl transition-all duration-500 bg-white`}
                    >
                      {/* Product Image Area */}
                      <div className={`aspect-[4/5] ${product.bg} bg-opacity-30 relative flex items-center justify-center overflow-hidden`}>
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/0 to-white/20" />
                        
                        {/* Branding Badge */}
                        <div className="absolute top-6 left-0 w-full flex justify-center z-10 opacity-60 group-hover:opacity-100 transition-opacity">
                           <div className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">HSnack Collection</div>
                        </div>

                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-3/4 h-auto object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3 z-10"
                        />
                      </div>

                      {/* Content Area */}
                      <div className="p-8 relative">
                        <h3 className="text-2xl font-bold font-serif text-primary mb-3 group-hover:text-foreground transition-colors">{product.name}</h3>
                        
                        <div className="flex items-center justify-between border-t border-border pt-6 mt-auto">
                           <div className="flex flex-col">
                             <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Pack Size</span>
                             <span className="text-sm font-bold text-foreground">100g / 250g</span>
                           </div>
                           <button 
                            onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})}
                            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 group-hover:scale-105"
                           >
                            View Nutrition
                          </button>
                        </div>
                      </div>
                    </motion.div>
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
              >
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {seedProducts.map((product, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={{ y: -8 }}
                      onViewportEnter={() => playPop()}
                      className={`group relative overflow-hidden rounded-2xl border border-border/50 shadow-sm hover:shadow-xl transition-all duration-500 bg-white ${product.isMix ? 'md:col-span-2' : ''}`}
                    >
                      {/* Product Image Area */}
                      <div className={`${product.isMix ? 'aspect-[2/1.3]' : 'aspect-[4/5]'} ${product.bg} bg-opacity-30 relative flex items-center justify-center overflow-hidden`}>
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/0 to-white/20" />
                        
                        {product.isMix && (
                           <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider z-20">
                             Bestseller
                           </div>
                        )}

                        <img 
                          src={product.image} 
                          alt={product.name}
                          className={`${product.isMix ? 'w-1/2' : 'w-3/4'} h-auto object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-110 z-10`}
                        />
                      </div>

                      {/* Content Area */}
                      <div className="p-6 relative">
                        <h3 className="text-xl font-bold font-serif text-primary mb-2 group-hover:text-foreground transition-colors">{product.name}</h3>
                        
                        <div className="flex items-center justify-between border-t border-border pt-4 mt-4">
                           <div className="flex flex-col">
                             <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Pack Size</span>
                             <span className="text-xs font-bold text-foreground">200g</span>
                           </div>
                           <button 
                            onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})}
                            className="bg-secondary/10 text-primary border border-primary/20 px-4 py-2 rounded-sm text-[10px] font-bold tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all group-hover:scale-105"
                           >
                            View Nutrition
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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