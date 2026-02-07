import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavigationMenu } from "@/components/navigation-menu";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

// Reuse product data
const makhanaProducts = [
  {
    name: "Zesty Peri Peri",
    category: "Makhana",
    description: "A fiery dance of African Bird's Eye Chili and zesty lemon.",
    image: "/images/hsnack-packet-peri.png",
    bg: "bg-[#FFEBEE]", // Light Red/Pink
    accent: "bg-orange-500",
    textAccent: "text-orange-600",
    price: "₹120"
  },
  {
    name: "Tangy Tomato",
    category: "Makhana",
    description: "Sun-ripened tomatoes blended with a secret mix of aromatic spices.",
    image: "/images/hsnack-packet-tomato.png",
    bg: "bg-[#FFEBEE]", // Light Red
    accent: "bg-red-500",
    textAccent: "text-red-600",
    price: "₹120"
  },
  {
    name: "Minty Pudina",
    category: "Makhana",
    description: "Cooling Himalayas mint meets zestful black salt.",
    image: "/images/hsnack-packet-pudina.png",
    bg: "bg-[#E0F2F1]", // Light Teal
    accent: "bg-emerald-500",
    textAccent: "text-emerald-600",
    price: "₹120"
  },
  {
    name: "Super 7 Mix",
    category: "Seeds",
    description: "The ultimate power blend of 7 super seeds for daily vitality.",
    image: "/images/hsnack-packet-mix.png",
    bg: "bg-[#E3F2FD]", // Light Blue
    accent: "bg-blue-600",
    textAccent: "text-blue-700",
    price: "₹140"
  },
  {
    name: "Pumpkin Seeds",
    category: "Seeds",
    description: "Premium roasted pumpkin seeds rich in magnesium and zinc.",
    image: "/images/hsnack-packet-pumpkin.png",
    bg: "bg-[#F1F8E9]", // Light Green
    accent: "bg-green-600",
    textAccent: "text-green-700",
    price: "₹90"
  }
];

export default function Products() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary selection:text-primary-foreground">
      <NavigationMenu />

      <main className="pt-24">
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-6 mb-16 text-center">
             <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-6xl md:text-9xl font-black italic tracking-tighter text-foreground mb-6 uppercase"
             >
               Our <span className="text-primary">Products</span>
             </motion.h1>
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
               Explore our range of guilt-free, roasted snacks designed for the modern lifestyle.
             </p>
          </div>

          <div className="w-full overflow-x-auto pb-12 hide-scrollbar">
             <div className="flex px-6 md:px-12 gap-6 md:gap-8 min-w-max">
               {makhanaProducts.map((product, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, x: 50 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: index * 0.1 }}
                   onMouseEnter={() => setHoveredIndex(index)}
                   onMouseLeave={() => setHoveredIndex(null)}
                   className={`relative w-[300px] md:w-[400px] h-[500px] md:h-[600px] rounded-3xl overflow-hidden flex flex-col transition-all duration-500 ${product.bg} group`}
                 >
                   {/* Background Elements */}
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-multiply"></div>
                   <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-40 translate-x-1/3 -translate-y-1/3 ${product.accent}`}></div>
                   
                   {/* Product Image - Floating Effect */}
                   <div className="relative flex-1 flex items-center justify-center p-8 z-10">
                     <motion.img 
                       src={product.image} 
                       alt={product.name}
                       animate={{ 
                         y: hoveredIndex === index ? -20 : 0,
                         scale: hoveredIndex === index ? 1.1 : 1,
                         rotate: hoveredIndex === index ? 5 : 0
                       }}
                       transition={{ type: "spring", stiffness: 300, damping: 20 }}
                       className="w-full h-auto object-contain drop-shadow-2xl"
                     />
                   </div>

                   {/* Content */}
                   <div className="relative z-20 p-8 pt-0 mt-auto">
                     <div className="flex items-center gap-2 mb-2">
                       <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/80 backdrop-blur-sm ${product.textAccent}`}>
                         {product.category}
                       </span>
                       <div className="flex gap-0.5 text-yellow-500">
                         {[...Array(5)].map((_, i) => (
                           <Star key={i} className="w-3 h-3 fill-current" />
                         ))}
                       </div>
                     </div>
                     
                     <h3 className={`text-4xl font-black italic tracking-tighter uppercase mb-2 text-foreground group-hover:${product.textAccent} transition-colors`}>
                       {product.name.split(" ")[0]} <br/>
                       <span className={product.textAccent}>{product.name.split(" ").slice(1).join(" ")}</span>
                     </h3>
                     
                     <div className="flex items-end justify-between mt-6">
                        <button className={`w-12 h-12 rounded-full flex items-center justify-center ${product.accent} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          <ArrowRight className="w-5 h-5" />
                        </button>
                        <span className="text-2xl font-bold text-foreground">{product.price}</span>
                     </div>
                   </div>
                   
                   {/* Quick View Overlay */}
                   <div className={`absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center transition-all duration-300 ${hoveredIndex === index ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                      <h4 className="text-2xl font-bold text-white mb-4">{product.name}</h4>
                      <p className="text-white/80 mb-8 leading-relaxed">{product.description}</p>
                      <button className={`px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm bg-white text-black hover:scale-105 transition-transform`}>
                        View Details
                      </button>
                   </div>
                 </motion.div>
               ))}
               
               {/* "More Coming Soon" Card */}
               <div className="w-[300px] md:w-[400px] h-[500px] md:h-[600px] rounded-3xl border-4 border-dashed border-border flex items-center justify-center bg-secondary/5">
                 <div className="text-center p-8">
                   <h3 className="text-3xl font-black italic text-muted-foreground uppercase mb-4">More <br/>Flavors</h3>
                   <p className="text-muted-foreground">Coming Soon</p>
                 </div>
               </div>
             </div>
          </div>
        </section>
      </main>
    </div>
  );
}