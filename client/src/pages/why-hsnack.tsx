import { NavigationMenu } from "@/components/navigation-menu";
import { motion } from "framer-motion";
import { MapPin, Flame, Droplets, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

export default function WhyHsnack() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream font-sans text-foreground">
      <NavigationMenu />
      
      <div className="h-20" />

      <section className="py-24">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-green-dark mb-8" data-testid="text-why-heading">
            Bridging the Nutrition Gap.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            As India faces a growing challenge with lifestyle diseases and processed-food dependence, the shift toward preventive healthcare has never been more urgent. HSnack responds with clean, nutrient-dense staples that replace empty calories with high-satiety fuel.
          </p>
        </div>
      </section>

      <section className="py-28 bg-green-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h3 className="text-sm font-bold tracking-[0.3em] text-white/50 uppercase mb-4">The HSnack Advantage</h3>
            <h2 className="text-5xl md:text-6xl font-sans font-black italic tracking-tight text-white">
              ENGINEERED FOR <span className="text-orange-300">TRUST.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: "Premium Sourcing", text: "Bihar's Jumbo Grade Makhana yield, triple-sorted for size and purity.", color: "text-emerald-300", bg: "bg-emerald-500/15" },
              { icon: Flame, title: "Roasted Integrity", text: "Slow-roasted at controlled temperatures. Zero frying. Zero palm oil.", color: "text-orange-300", bg: "bg-orange-500/15" },
              { icon: Droplets, title: "Olive Oil Based", text: "Seasoned using premium olive oil solely for flavoring adherence.", color: "text-amber-300", bg: "bg-amber-500/15" },
              { icon: ShieldCheck, title: "Honest Labeling", text: "Complete transparency. No hidden preservatives or artificial additives.", color: "text-sky-300", bg: "bg-sky-500/15" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-sm p-10 rounded-2xl border border-white/10 hover:border-orange-300/30 transition-all duration-300 relative group overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 ${item.bg} rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500`} />
                <div className={`w-14 h-14 flex items-center justify-center ${item.bg} ${item.color} rounded-2xl mb-8 relative z-10 group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h4 className="text-lg font-bold tracking-wide uppercase text-white mb-4 relative z-10">{item.title}</h4>
                <p className="text-base text-white/60 leading-relaxed relative z-10">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-cream">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-green-dark mb-6">
                Why Choose <br/>
                <span className="text-orange-brand italic">Smart Snacking?</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Most snacks are designed to be addictive, not nourishing. We flipped the script. See how HSnack stacks up against your average bag of chips.
              </p>
               
              <div className="space-y-5">
                {[
                  { title: "Nutrient Dense", desc: "Packed with Protein, Magnesium, and Potassium." },
                  { title: "Clean Energy", desc: "Sustained energy release without the crash." },
                  { title: "Guilt-Free", desc: "Roasted, never fried. Zero trans fats." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-green-light rounded-2xl border border-green-brand/10">
                    <div className="w-10 h-10 rounded-full bg-green-brand/15 flex items-center justify-center text-green-brand flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-dark">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
             
            <div className="flex-1 w-full">
              <div className="bg-cream-light rounded-3xl p-8 md:p-12 relative border border-green-brand/10 shadow-sm">
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-border">
                  <div className="grid grid-cols-3 bg-green-brand text-white text-xs md:text-sm font-bold uppercase tracking-wider py-4 text-center">
                    <div>Feature</div>
                    <div className="text-emerald-200">HSnack</div>
                    <div className="text-white/50">Fried Chips</div>
                  </div>
                   
                  {[
                    { feature: "Cooking Method", hsnack: "Slow Roasted", chips: "Deep Fried" },
                    { feature: "Fat Content", hsnack: "Low (Healthy Fats)", chips: "Very High" },
                    { feature: "Protein", hsnack: "High", chips: "Negligible" },
                    { feature: "Artificial Additives", hsnack: "None", chips: "Common" },
                    { feature: "Feeling", hsnack: "Light & Energized", chips: "Bloated" }
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-3 border-b border-border text-sm py-5 px-4 items-center">
                      <div className="font-bold text-foreground">{row.feature}</div>
                      <div className="text-center font-bold text-green-brand bg-green-light py-1 rounded-lg">{row.hsnack}</div>
                      <div className="text-center text-muted-foreground">{row.chips}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-orange-brand text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-sans font-black italic tracking-tight mb-8">
            Ready to Snack Smart?
          </h2>
          <Link href="/products">
            <span className="bg-white text-orange-brand px-10 py-4 rounded-full font-bold tracking-widest uppercase hover:bg-cream cursor-pointer transition-all inline-block hover:scale-105 shadow-lg" data-testid="link-shop-collection">
              Shop The Collection
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
