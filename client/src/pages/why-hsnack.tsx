import { NavigationMenu } from "@/components/navigation-menu";
import { motion } from "framer-motion";
import { MapPin, Flame, Droplets, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function WhyHsnack() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream font-sans text-foreground">
      <NavigationMenu />
      
      <div className="h-20" />

      <section className="py-28 md:py-36">
        <div className="container mx-auto px-6 md:px-8 text-center max-w-4xl">
          <FadeIn>
            <span className="text-xs font-bold tracking-[0.3em] text-orange-brand uppercase mb-4 block">Our Mission</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-green-dark mb-8" data-testid="text-why-heading">
              Bridging the Nutrition Gap.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              As India faces a growing challenge with lifestyle diseases and processed-food dependence, the shift toward preventive healthcare has never been more urgent. HSnack responds with clean, nutrient-dense staples that replace empty calories with high-satiety fuel.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-32 md:py-40 bg-green-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/8 rounded-full blur-[200px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/8 rounded-full blur-[200px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-8 relative z-10">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-xs font-bold tracking-[0.3em] text-white/40 uppercase mb-4 block">The HSnack Advantage</span>
              <h2 className="text-5xl md:text-6xl font-sans font-black italic tracking-tight text-white">
                ENGINEERED FOR <span className="text-orange-300">TRUST.</span>
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: MapPin, title: "Premium Sourcing", text: "Bihar's Jumbo Grade Makhana yield, triple-sorted for size and purity.", color: "text-emerald-300", bg: "bg-emerald-500/12" },
              { icon: Flame, title: "Roasted Integrity", text: "Slow-roasted at controlled temperatures. Zero frying. Zero palm oil.", color: "text-orange-300", bg: "bg-orange-500/12" },
              { icon: Droplets, title: "Olive Oil Based", text: "Seasoned using premium olive oil solely for flavoring adherence.", color: "text-amber-300", bg: "bg-amber-500/12" },
              { icon: ShieldCheck, title: "Honest Labeling", text: "Complete transparency. No hidden preservatives or artificial additives.", color: "text-sky-300", bg: "bg-sky-500/12" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <motion.div 
                  whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                  className="bg-white/5 backdrop-blur-sm p-8 lg:p-10 rounded-3xl border border-white/8 hover:border-white/15 transition-all duration-500 relative group overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 ${item.bg} rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700`} />
                  <div className={`w-14 h-14 flex items-center justify-center ${item.bg} ${item.color} rounded-2xl mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-base font-bold tracking-wide uppercase text-white mb-3 relative z-10">{item.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed relative z-10">{item.text}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 md:py-36 bg-cream">
        <div className="container mx-auto px-6 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">
            <div className="flex-1">
              <FadeIn>
                <span className="text-xs font-bold tracking-[0.3em] text-orange-brand uppercase mb-4 block">Smart Choice</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-green-dark mb-6">
                  Why Choose <br/>
                  <span className="text-orange-brand italic">Smart Snacking?</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                  Most snacks are designed to be addictive, not nourishing. We flipped the script. See how HSnack stacks up against your average bag of chips.
                </p>
              </FadeIn>
               
              <div className="space-y-4">
                {[
                  { title: "Nutrient Dense", desc: "Packed with Protein, Magnesium, and Potassium." },
                  { title: "Clean Energy", desc: "Sustained energy release without the crash." },
                  { title: "Guilt-Free", desc: "Roasted, never fried. Zero trans fats." }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <motion.div 
                      whileHover={{ x: 4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                      className="flex items-center gap-4 p-5 bg-green-light rounded-2xl border border-green-brand/8 hover:border-green-brand/20 transition-all duration-300 group"
                    >
                      <div className="w-11 h-11 rounded-full bg-green-brand/12 flex items-center justify-center text-green-brand flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-green-dark">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </motion.div>
                  </FadeIn>
                ))}
              </div>
            </div>
             
            <FadeIn delay={0.2} className="flex-1 w-full">
              <div className="bg-cream-light rounded-3xl p-6 md:p-10 relative border border-green-brand/8 shadow-sm">
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-border/60">
                  <div className="grid grid-cols-3 bg-green-brand text-white text-xs md:text-sm font-bold uppercase tracking-wider py-5 text-center">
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
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="grid grid-cols-3 border-b border-border/40 text-sm py-5 px-4 items-center hover:bg-green-light/30 transition-colors duration-200"
                    >
                      <div className="font-bold text-foreground text-xs md:text-sm">{row.feature}</div>
                      <div className="text-center font-bold text-green-brand bg-green-light py-1.5 rounded-lg text-xs md:text-sm">{row.hsnack}</div>
                      <div className="text-center text-muted-foreground text-xs md:text-sm">{row.chips}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28 bg-orange-brand text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-brand via-orange-brand to-orange-dark opacity-50" />
        <div className="container mx-auto px-6 md:px-8 relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-sans font-black italic tracking-tight mb-10">
              Ready to Snack Smart?
            </h2>
            <Link href="/products">
              <span className="bg-white text-orange-brand px-12 py-5 rounded-full font-bold tracking-widest uppercase hover:bg-cream cursor-pointer transition-all duration-300 inline-block hover:scale-105 active:scale-95 shadow-xl" data-testid="link-shop-collection">
                Shop The Collection
              </span>
            </Link>
          </FadeIn>
        </div>
      </section>

      <footer className="bg-green-dark pt-14 pb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-green-brand via-orange-brand to-green-brand" />
        <div className="container mx-auto px-6 md:px-8 text-center text-white/25 text-sm">
          <p>&copy; {new Date().getFullYear()} Hara Foods & Nutrition. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
