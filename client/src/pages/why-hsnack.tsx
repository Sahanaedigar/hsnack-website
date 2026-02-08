import { NavigationMenu } from "@/components/navigation-menu";
import { motion } from "framer-motion";
import { MapPin, Flame, Droplets, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

export default function WhyHsnack() {
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-stone-950 font-sans text-white">
      <NavigationMenu />
      
      {/* Spacer for fixed nav */}
      <div className="h-24" />

      {/* Bridging the Nutrition Gap */}
      <section className="py-24 bg-transparent">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-white mb-8">
            Bridging the Nutrition Gap.
          </h2>
          <p className="text-lg text-stone-400 leading-relaxed">
            As India faces a growing challenge with lifestyle diseases and processed-food dependence, the shift toward preventive healthcare has never been more urgent. HSnack responds with clean, nutrient-dense staples that replace empty calories with high-satiety fuel.
          </p>
        </div>
      </section>

      {/* Engineered for Trust */}
      <section className="py-32 bg-stone-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-900/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h3 className="text-sm font-bold tracking-[0.3em] text-stone-400 uppercase mb-4">The HSnack Advantage</h3>
            <h2 className="text-5xl md:text-6xl font-sans font-black italic tracking-tight text-white">
              ENGINEERED FOR <span className="text-orange-500">TRUST.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { 
                icon: MapPin, 
                title: "Premium Sourcing", 
                text: "Bihar's Jumbo Grade Makhana yield, triple-sorted for size and purity.",
                color: "text-emerald-400",
                bg: "bg-emerald-900/20"
              },
              { 
                icon: Flame, 
                title: "Roasted Integrity", 
                text: "Slow-roasted at controlled temperatures. Zero frying. Zero palm oil.",
                color: "text-orange-400",
                bg: "bg-orange-900/20"
              },
              { 
                icon: Droplets, 
                title: "Olive Oil Based", 
                text: "Seasoned using premium olive oil solely for flavoring adherence.",
                color: "text-yellow-400",
                bg: "bg-yellow-900/20"
              },
              { 
                icon: ShieldCheck, 
                title: "Honest Labeling", 
                text: "Complete transparency. No hidden preservatives or artificial additives.",
                color: "text-blue-400",
                bg: "bg-blue-900/20"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-stone-800 p-10 rounded-xl border border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 ${item.bg} rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500`} />
                <div className={`w-14 h-14 flex items-center justify-center ${item.bg} ${item.color} rounded-2xl mb-8 relative z-10 group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h4 className="text-lg font-bold tracking-wide uppercase text-white mb-4 relative z-10">{item.title}</h4>
                <p className="text-base text-stone-400 leading-relaxed relative z-10">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-32 bg-transparent">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row gap-16 items-center">
             <div className="flex-1">
               <h2 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-white mb-6">
                 Why Choose <br/>
                 <span className="text-orange-500 italic">Smart Snacking?</span>
               </h2>
               <p className="text-lg text-stone-400 mb-10 leading-relaxed">
                 Most snacks are designed to be addictive, not nourishing. We flipped the script. See how HSnack stacks up against your average bag of chips.
               </p>
               
               <div className="space-y-6">
                 <div className="flex items-center gap-4 p-4 bg-emerald-900/10 rounded-lg border border-emerald-900/20">
                   <div className="w-10 h-10 rounded-full bg-emerald-900/20 flex items-center justify-center text-emerald-500 flex-shrink-0">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-white">Nutrient Dense</h4>
                     <p className="text-sm text-stone-400">Packed with Protein, Magnesium, and Potassium.</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 p-4 bg-emerald-900/10 rounded-lg border border-emerald-900/20">
                   <div className="w-10 h-10 rounded-full bg-emerald-900/20 flex items-center justify-center text-emerald-500 flex-shrink-0">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-white">Clean Energy</h4>
                     <p className="text-sm text-stone-400">Sustained energy release without the crash.</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 p-4 bg-emerald-900/10 rounded-lg border border-emerald-900/20">
                   <div className="w-10 h-10 rounded-full bg-emerald-900/20 flex items-center justify-center text-emerald-500 flex-shrink-0">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-white">Guilt-Free</h4>
                     <p className="text-sm text-stone-400">Roasted, never fried. Zero trans fats.</p>
                   </div>
                 </div>
               </div>
             </div>
             
             <div className="flex-1 w-full">
               <div className="bg-stone-900 rounded-2xl p-8 md:p-12 relative border border-white/5">
                 {/* Decorative comparison chart */}
                 <div className="bg-stone-800 rounded-xl shadow-lg overflow-hidden border border-white/5">
                   <div className="grid grid-cols-3 bg-emerald-900/80 text-white text-xs md:text-sm font-bold uppercase tracking-wider py-4 text-center">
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
                     <div key={i} className="grid grid-cols-3 border-b border-white/5 text-sm py-5 px-4 items-center">
                       <div className="font-bold text-white">{row.feature}</div>
                       <div className="text-center font-bold text-emerald-400 bg-emerald-900/20 py-1 rounded-md">{row.hsnack}</div>
                       <div className="text-center text-stone-500">{row.chips}</div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-sans font-black italic tracking-tight mb-8">
            Ready to Snack Smart?
          </h2>
          <Link href="/products">
            <span className="bg-white text-primary px-10 py-4 rounded-sm font-bold tracking-widest uppercase hover:bg-secondary cursor-pointer transition-all inline-block hover:scale-105">
              Shop The Collection
            </span>
          </Link>
        </div>
      </section>
      
    </div>
  );
}