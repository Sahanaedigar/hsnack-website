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
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      <NavigationMenu />
      
      {/* Spacer for fixed nav */}
      <div className="h-24" />

      {/* Bridging the Nutrition Gap */}
      <section className="py-24 bg-transparent">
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
      <section className="py-32 bg-[#F5F3EF] relative overflow-hidden">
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
      <section className="py-32 bg-transparent">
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