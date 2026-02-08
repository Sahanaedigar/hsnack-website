import { NavigationMenu } from "@/components/navigation-menu";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, Instagram, Linkedin, Twitter, Mail } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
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
    description: "Rich in Omega-3s and fiber.",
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
    description: "The ultimate superfood powerhouse.",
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
    description: "Complete plant-based protein.",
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
    description: "Nutty, crunchy, and calcium-rich.",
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
    description: "Packed with magnesium and zinc.",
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
    description: "Vitamin E rich everyday snack.",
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
    description: "The perfect blend of all things good.",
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
  const [email, setEmail] = useState("");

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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Subscribed!",
      description: "You're now on the list for new flavor drops.",
    });
    setEmail("");
  }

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
    <div className="min-h-screen bg-neutral-950 text-white overflow-x-hidden selection:bg-orange-500/30 font-sans">
      
      {/* Nutrition Modal */}
      <AnimatePresence>
        {selectedNutrition && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNutrition(null)}
              className="fixed inset-0 bg-black/90 z-[80] backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-sm h-fit bg-neutral-900 z-[90] p-8 shadow-2xl rounded-xl border border-white/10"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white font-serif">{selectedNutrition.name}</h3>
                  <p className="text-xs text-neutral-400 tracking-widest uppercase mt-1">Nutrition Facts</p>
                </div>
                <button onClick={() => setSelectedNutrition(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-5 h-5 text-neutral-400" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="font-bold text-neutral-200">Calories</span>
                  <span className="font-mono text-orange-500 font-bold">{selectedNutrition.nutrition.calories}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-neutral-400">Protein</span>
                  <span className="font-mono text-neutral-200">{selectedNutrition.nutrition.protein}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-neutral-400">Total Fat</span>
                  <span className="font-mono text-neutral-200">{selectedNutrition.nutrition.fat}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-neutral-400">Carbohydrates</span>
                  <span className="font-mono text-neutral-200">{selectedNutrition.nutrition.carbs}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-neutral-400">Dietary Fiber</span>
                  <span className="font-mono text-neutral-200">{selectedNutrition.nutrition.fiber}</span>
                </div>
              </div>
              
              <div className="mt-8">
                <button 
                  onClick={() => setSelectedNutrition(null)}
                  className="w-full bg-orange-500 text-white py-4 text-xs font-black tracking-widest uppercase hover:bg-orange-600 transition-all rounded-lg shadow-lg shadow-orange-500/20"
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
          <div className="absolute inset-0 bg-neutral-950/60 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-10" />
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-60"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
        
        <div className="container mx-auto px-6 relative z-20 h-full flex flex-col md:flex-row items-center justify-center gap-12 pt-24">
          {/* Text Content */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
              className="flex-1 text-center md:text-left"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-8 hover:bg-white/20 transition-colors cursor-default"
              >
                <span className={`w-2 h-2 rounded-full animate-pulse bg-orange-500`} />
                <span className="text-xs font-bold tracking-widest uppercase text-white">New Flavors</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter mb-8 leading-[0.85] drop-shadow-2xl uppercase">
                {heroSlides[currentSlide].title} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">{heroSlides[currentSlide].subtitle}</span> <br/>
                {heroSlides[currentSlide].suffix}
              </h1>
              
              <p className="text-xl md:text-2xl text-neutral-200 font-medium mb-10 max-w-xl leading-relaxed drop-shadow-lg text-balance">
                {heroSlides[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
                <button 
                  onClick={() => setSelectedNutrition({name: makhanaProducts[currentSlide].name, nutrition: makhanaProducts[currentSlide].nutrition})}
                  className="px-10 py-5 bg-orange-600 text-white font-black text-base tracking-widest uppercase hover:bg-orange-500 hover:scale-105 transition-all shadow-xl shadow-orange-500/30 rounded-full"
                >
                  Discover Flavor
                </button>
                <Link href="/products">
                  <button className="px-10 py-5 bg-white/10 text-white font-black text-base tracking-widest uppercase hover:bg-white/20 hover:scale-105 transition-all backdrop-blur-md border border-white/20 rounded-full">
                    View All
                  </button>
                </Link>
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
                className="w-full max-w-2xl object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] relative z-10"
              >
                <img 
                  src={heroSlides[currentSlide].image} 
                  alt={heroSlides[currentSlide].subtitle} 
                  className="w-full h-auto object-contain max-h-[70vh]"
                />
                
                {/* Floating Elements - Improved visibility */}
                <motion.div 
                  animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className={`absolute -top-10 -right-10 w-40 h-40 ${heroSlides[currentSlide].accent1} blur-[80px] rounded-full mix-blend-screen`}
                />
                 <motion.div 
                  animate={{ y: [0, 40, 0], opacity: [0, 0.6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className={`absolute -bottom-10 -left-10 w-48 h-48 ${heroSlides[currentSlide].accent2} blur-[80px] rounded-full mix-blend-screen`}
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
                  ? "w-12 bg-orange-500 scale-100" 
                  : "w-3 bg-white/30 hover:bg-white/50"
              } h-3 rounded-full`}
            />
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />

      {/* The Collection */}
      <section id="collection" className="py-32 bg-neutral-950 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-blue-500/5 blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 mb-20 relative z-10">
          <FadeInWhenVisible>
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-10">
              <div>
                <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-white mb-4">
                  The Collection
                </h2>
                <p className="text-neutral-400 text-lg max-w-lg">Curated flavors for every palate. Roasted to perfection.</p>
              </div>
              <Link href="/products">
                <span className="group flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-full transition-all cursor-pointer">
                  <span className="text-sm font-black tracking-widest uppercase text-white">View All Products</span>
                  <ArrowRight className="w-5 h-5 text-orange-500 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </FadeInWhenVisible>
        </div>

        <div className="relative w-full space-y-12">
          {/* Marquee Row */}
          <div className="flex gap-8 w-max animate-marquee pl-6 py-8">
            {[...makhanaProducts, ...seedProducts, ...makhanaProducts, ...seedProducts].map((product, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -20, scale: 1.02 }}
                onClick={() => setSelectedNutrition({name: product.name, nutrition: product.nutrition})}
                className={`group relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl transition-all duration-500 bg-neutral-900/50 backdrop-blur-sm min-w-[380px] max-w-[380px] flex-shrink-0 cursor-pointer`}
              >
                {/* Product Image Area */}
                <div className={`aspect-[4/5] relative flex items-center justify-center overflow-hidden p-0 bg-gradient-to-b from-white/5 to-transparent`}>
                  <div className={`absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500 ${product.bg}`} />
                  
                  {/* Branding Badge */}
                  <div className="absolute top-6 left-0 w-full flex justify-center z-10 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="text-[10px] font-black tracking-[0.3em] text-white uppercase px-4 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md">HSNACK</div>
                  </div>

                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-auto object-contain drop-shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 z-10"
                  />
                </div>

                {/* Content Area */}
                <div className="p-8 relative text-center">
                  <h3 className="text-3xl font-bold font-serif text-white mb-3 group-hover:text-orange-500 transition-colors">{product.name}</h3>
                  <p className="text-neutral-400 text-sm line-clamp-2 px-4 leading-relaxed">{product.description}</p>
                  
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest border-b border-orange-500 pb-1">View Nutrition</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Why HSNACK Section - Added for spacing and visual break */}
      <section id="why-hsnack" className="py-32 bg-neutral-950 relative">
        <div className="container mx-auto px-6">
           <FadeInWhenVisible>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Engineered for <span className="text-orange-500">Health</span></h2>
              <p className="text-xl text-neutral-400 leading-relaxed">
                We believe snacking shouldn't be a compromise. That's why we've perfected the art of roasting, eliminating the need for frying while keeping the crunch you crave.
              </p>
            </div>
           </FadeInWhenVisible>

           <div className="grid md:grid-cols-3 gap-12">
              {[
                { title: "Roast, Not Fried", desc: "Zero oil absorption, maximum crunch.", icon: "🔥" },
                { title: "Farm to Pack", desc: "Sourced directly from trusted partners.", icon: "🌱" },
                { title: "Clean Label", desc: "No hidden nasties or artificial preservatives.", icon: "✨" }
              ].map((item, idx) => (
                <FadeInWhenVisible key={idx} delay={idx * 0.2}>
                  <div className="bg-neutral-900/50 p-10 rounded-3xl border border-white/5 hover:border-orange-500/30 transition-colors text-center group">
                    <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">{item.icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-neutral-400">{item.desc}</p>
                  </div>
                </FadeInWhenVisible>
              ))}
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-blue-500 opacity-50" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24 mb-20">
            <div className="md:col-span-5">
              <div className="text-3xl font-serif font-bold tracking-tight text-white mb-8">
                HARA<span className="text-white/40 font-normal">FOODS</span>
              </div>
              <p className="text-neutral-400 text-lg leading-relaxed max-w-sm mb-8">
                Building a healthier India, one bite at a time. We believe in the power of real food, honest ingredients, and sustainable sourcing.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white hover:bg-orange-500 hover:border-orange-500 hover:scale-110 transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-600 hover:scale-110 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white hover:bg-sky-500 hover:border-sky-500 hover:scale-110 transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Company</h4>
              <ul className="space-y-4 text-neutral-400">
                <li><a href="/about" className="hover:text-orange-500 transition-colors">Our Story</a></li>
                <li><a href="/why-hsnack" className="hover:text-orange-500 transition-colors">Why HSnack</a></li>
                <li><a href="/products" className="hover:text-orange-500 transition-colors">Products</a></li>
                <li><a href="/partnerships" className="hover:text-orange-500 transition-colors">Partner With Us</a></li>
                <li><a href="/contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div className="md:col-span-4">
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-xs">Stay Updated</h4>
              <p className="text-neutral-400 mb-6">Subscribe to our newsletter for new flavor drops and health tips.</p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-4">
                <input 
                  type="email" 
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white placeholder:text-neutral-600 focus:outline-none focus:border-orange-500 transition-colors"
                />
                <button type="submit" className="bg-orange-600 text-white font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-orange-500 transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-neutral-600 text-sm">
              © {new Date().getFullYear()} Hara Foods & Nutrition. All rights reserved.
            </p>
            <div className="flex gap-8 text-neutral-600 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}