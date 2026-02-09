import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavigationMenu } from "@/components/navigation-menu";
import { ArrowRight, X } from "lucide-react";
import { Link } from "wouter";

const makhanaProducts = [
  {
    name: "Zesty Peri Peri",
    category: "Makhana",
    description: "A fiery dance of African Bird's Eye Chili and zesty lemon.",
    longDescription: "A fiery dance of African Bird's Eye Chili and zesty lemon. Perfectly balanced for those who crave a spicy kick without the burn. The ultimate guilt-free party starter.",
    image: "/images/hsnack-packet-peri.png",
    bg: "bg-orange-50",
    accent: "bg-orange-brand",
    textAccent: "text-orange-brand",
    price: "\u20b9120",
    nutrition: { calories: "120 kcal", protein: "4g", fat: "5g", carbs: "18g", fiber: "2g" }
  },
  {
    name: "Tangy Tomato",
    category: "Makhana",
    description: "Sun-ripened tomatoes blended with a secret mix of aromatic spices.",
    longDescription: "Nostalgia in every bite. Sun-ripened tomatoes blended with a secret mix of aromatic spices. Sweet, savory, and impossibly tangy \u2013 a timeless classic reinvented.",
    image: "/images/hsnack-packet-tomato.png",
    bg: "bg-red-50",
    accent: "bg-red-500",
    textAccent: "text-red-600",
    price: "\u20b9120",
    nutrition: { calories: "115 kcal", protein: "3.5g", fat: "4.5g", carbs: "19g", fiber: "2g" }
  },
  {
    name: "Minty Pudina",
    category: "Makhana",
    description: "Cooling Himalayas mint meets zestful black salt.",
    longDescription: "Cooling Himalayas mint meets zestful black salt. A refreshing palate cleanser that transforms snacking into a rejuvenating experience. Crisp, light, and aromatically soothing.",
    image: "/images/hsnack-packet-pudina.png",
    bg: "bg-emerald-50",
    accent: "bg-green-brand",
    textAccent: "text-green-brand",
    price: "\u20b9120",
    nutrition: { calories: "110 kcal", protein: "4g", fat: "4g", carbs: "18g", fiber: "2.5g" }
  }
];

const seedProducts = [
  { name: "Flaxseeds", category: "Seeds", description: "Rich in Omega-3 fatty acids, lignans, and fiber.", image: "/images/hsnack-packet-flax.png", bg: "bg-amber-50", accent: "bg-amber-500", textAccent: "text-amber-600", price: "\u20b980", nutrition: { calories: "150 kcal", protein: "5g", fat: "12g", carbs: "8g", fiber: "8g" } },
  { name: "Chia Seeds", category: "Seeds", description: "Packed with antioxidants, minerals, and heart-healthy fats.", image: "/images/hsnack-packet-chia.png", bg: "bg-slate-50", accent: "bg-slate-500", textAccent: "text-slate-600", price: "\u20b995", nutrition: { calories: "140 kcal", protein: "4.5g", fat: "9g", carbs: "12g", fiber: "10g" } },
  { name: "Hemp Seeds", category: "Seeds", description: "A complete protein source with all nine essential amino acids.", image: "/images/hsnack-packet-hemp.png", bg: "bg-green-50", accent: "bg-green-brand", textAccent: "text-green-brand", price: "\u20b9150", nutrition: { calories: "160 kcal", protein: "10g", fat: "13g", carbs: "2g", fiber: "1g" } },
  { name: "Sesame Seeds", category: "Seeds", description: "A great source of calcium, magnesium, and healthy fats.", image: "/images/hsnack-packet-sesame.png", bg: "bg-yellow-50", accent: "bg-yellow-500", textAccent: "text-yellow-600", price: "\u20b985", nutrition: { calories: "160 kcal", protein: "5g", fat: "14g", carbs: "6g", fiber: "3g" } },
  { name: "Pumpkin Seeds", category: "Seeds", description: "Premium roasted pumpkin seeds rich in magnesium and zinc.", image: "/images/hsnack-packet-pumpkin.png", bg: "bg-emerald-50", accent: "bg-emerald-600", textAccent: "text-emerald-700", price: "\u20b990", nutrition: { calories: "170 kcal", protein: "9g", fat: "14g", carbs: "4g", fiber: "2g" } },
  { name: "Sunflower Seeds", category: "Seeds", description: "A nutrient-dense snack loaded with Vitamin E and selenium.", image: "/images/hsnack-packet-sunflower.png", bg: "bg-yellow-50", accent: "bg-yellow-600", textAccent: "text-yellow-700", price: "\u20b985", nutrition: { calories: "165 kcal", protein: "6g", fat: "14g", carbs: "6g", fiber: "3g" } },
  { name: "Super 7 Mix", category: "Seeds", description: "The ultimate power blend of 7 super seeds for daily vitality.", image: "/images/hsnack-packet-mix.png", bg: "bg-blue-50", accent: "bg-blue-600", textAccent: "text-blue-700", price: "\u20b9140", nutrition: { calories: "155 kcal", protein: "7g", fat: "12g", carbs: "7g", fiber: "5g" } }
];

export default function Products() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const [selectedNutrition, setSelectedNutrition] = useState<{name: string, nutrition: any} | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const styles = `
    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-scroll {
      animation: scroll 60s linear infinite;
    }
    .animate-scroll:hover {
      animation-play-state: paused;
    }
  `;

  const comingSoonCard = {
    name: "More Coming Soon",
    category: "New Flavors",
    description: "Our chefs are crafting new exciting flavors for you.",
    longDescription: "",
    image: "/images/hsnack-packet-peri.png",
    bg: "bg-cream-dark",
    accent: "bg-gray-400",
    textAccent: "text-gray-500",
    price: "",
    nutrition: { calories: "-", protein: "-", fat: "-", carbs: "-", fiber: "-" },
    isPlaceholder: true
  };
  
  const extendedMakhana = [...makhanaProducts, comingSoonCard];
  const extendedSeeds = [...seedProducts, comingSoonCard];

  const ProductCard = ({ product, index, section }: { product: any, index: number, section: string }) => {
    const uniqueId = `${section}-${index}`;
    const [clickedIndex, setClickedIndex] = useState<string | null>(null);

    if (product.isPlaceholder) {
      return (
        <div className="min-w-[300px] w-[300px] md:w-[350px] h-[550px] rounded-3xl border-4 border-dashed border-green-brand/20 flex items-center justify-center bg-cream-dark mx-4">
          <div className="text-center p-8">
            <h3 className="text-4xl font-black italic text-muted-foreground uppercase mb-4">More <br/>Flavors</h3>
            <p className="text-muted-foreground font-bold tracking-widest uppercase text-sm">Coming Soon</p>
          </div>
        </div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
        onClick={() => setClickedIndex(clickedIndex === uniqueId ? null : uniqueId)}
        className={`relative min-w-[300px] w-[300px] md:w-[350px] h-[550px] rounded-3xl overflow-hidden flex flex-col transition-all duration-500 ${product.bg} group cursor-pointer shadow-lg hover:shadow-xl`}
        data-testid={`card-product-${section}-${index}`}
      >
        <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-30 translate-x-1/3 -translate-y-1/3 ${product.accent}`}></div>
        
        <div className="relative flex-1 flex items-center justify-center p-2 z-10">
          <motion.img 
            src={product.image} 
            alt={product.name}
            animate={{ 
              y: hoveredIndex === uniqueId ? -20 : 0,
              scale: hoveredIndex === uniqueId ? 1.1 : 1,
              rotate: hoveredIndex === uniqueId ? 5 : 0
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`w-full h-auto object-contain drop-shadow-2xl ${product.name === "Super 7 Mix" ? 'w-[90%]' : ''}`}
          />
        </div>

        <div className="relative z-20 p-6 pt-0 mt-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/80 backdrop-blur-sm ${product.textAccent}`}>
              {product.category}
            </span>
          </div>
          
          <h3 className="text-3xl font-black italic tracking-tighter uppercase mb-2 text-green-dark" data-testid={`text-product-${section}-${index}`}>
            {product.name}
          </h3>
          
          <div className="flex items-end justify-center mt-4">
            <button className={`w-10 h-10 rounded-full flex items-center justify-center ${product.accent} text-white shadow-lg group-hover:scale-110 transition-transform`}>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <AnimatePresence>
          {clickedIndex === uniqueId && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-green-dark/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center z-30"
              onClick={(e) => e.stopPropagation()} 
            >
              <div className="absolute top-4 right-4">
                <button onClick={(e) => { e.stopPropagation(); setClickedIndex(null); }} className="text-white/50 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <h4 className="text-2xl font-black italic text-white mb-2">{product.name}</h4>
              <p className="text-white/80 text-sm mb-8 leading-relaxed line-clamp-4">{product.longDescription || product.description}</p>
              
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNutrition({name: product.name, nutrition: product.nutrition});
                }}
                className="bg-orange-brand text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-lg"
                data-testid={`button-nutrition-${section}-${index}`}
              >
                View Nutrition
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-cream font-sans selection:bg-green-brand/20">
      <style>{styles}</style>
      <NavigationMenu />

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
                  <h3 className="text-xl font-bold text-green-dark font-serif">{selectedNutrition.name}</h3>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">Nutrition Facts</p>
                </div>
                <button onClick={() => setSelectedNutrition(null)} className="p-1 hover:bg-green-brand/10 rounded-full transition-colors">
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
                  className="w-full bg-green-brand text-white py-3 text-xs font-bold tracking-widest uppercase hover:bg-green-dark transition-colors rounded-xl"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="pt-24 pb-24">
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-6 mb-12 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-black italic tracking-tighter text-green-dark mb-4 uppercase"
              data-testid="text-products-heading"
            >
              Our <span className="text-orange-brand">Products</span>
            </motion.h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Guilt-free snacking, engineered for taste and health.
            </p>
          </div>

          <div className="mb-20">
            <div className="container mx-auto px-6 mb-8">
              <h2 className="text-3xl font-black italic tracking-tight text-green-dark border-l-4 border-orange-brand pl-4 uppercase">
                Roasted Makhana
              </h2>
            </div>
            <div className="w-full overflow-hidden pb-8">
              <div className="flex px-6 md:px-12 gap-12 min-w-max animate-scroll">
                {[...extendedMakhana, ...extendedMakhana].map((product, index) => (
                  <ProductCard key={`${index}-${product.name}`} product={product} index={index} section="makhana" />
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="container mx-auto px-6 mb-8">
              <h2 className="text-3xl font-black italic tracking-tight text-green-dark border-l-4 border-green-brand pl-4 uppercase">
                Super Seeds
              </h2>
            </div>
            <div className="w-full overflow-hidden pb-8">
              <div className="flex px-6 md:px-12 gap-12 min-w-max animate-scroll">
                {[...extendedSeeds, ...extendedSeeds].map((product, index) => (
                  <ProductCard key={`${index}-${product.name}`} product={product} index={index} section="seeds" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
