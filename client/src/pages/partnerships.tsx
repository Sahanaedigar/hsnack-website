import { NavigationMenu } from "@/components/navigation-menu";
import { motion } from "framer-motion";
import { CheckCircle2, Building2, Dumbbell, GraduationCap, Store } from "lucide-react";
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

export default function Partnerships() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const partnerTypes = [
    { label: "Corporate Gifting", icon: Building2, desc: "Premium snack hampers for your team" },
    { label: "Gyms & Cafes", icon: Dumbbell, desc: "Healthy options for health-conscious spaces" },
    { label: "Institutional Supply", icon: GraduationCap, desc: "Bulk supply for schools and hospitals" },
    { label: "Retail Partnerships", icon: Store, desc: "Stock HSnack in your store" }
  ];

  return (
    <div className="min-h-screen bg-cream font-sans">
      <NavigationMenu />
      
      <div className="h-20" />

      <section className="min-h-[calc(100vh-5rem)] flex items-center py-24 md:py-32 bg-green-dark text-white relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-8 relative z-10">
          <div className="max-w-4xl">
            <FadeIn>
              <span className="text-xs font-bold tracking-[0.3em] text-orange-300/80 uppercase mb-6 block">Grow With Us</span>
              <h2 className="text-5xl md:text-7xl font-sans font-black italic tracking-tight mb-8 leading-[0.9]" data-testid="text-partnerships-heading">
                PARTNERSHIPS & <br/>BULK ORDERS.
              </h2>
              <p className="text-lg md:text-xl text-white/60 mb-16 max-w-2xl leading-relaxed">
                Join the HSnack network. We serve corporate pantries, gyms, institutions, and retail partners across India with custom healthy snacking solutions.
              </p>
            </FadeIn>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-16">
              {partnerTypes.map((item, i) => (
                <FadeIn key={i} delay={i * 0.08}>
                  <motion.div 
                    whileHover={{ x: 4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                    className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/8 hover:border-orange-300/20 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-orange-brand/15 flex items-center justify-center text-orange-300 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-bold text-white text-sm">{item.label}</span>
                      <p className="text-white/40 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
            
            <FadeIn delay={0.3}>
              <Link href="/contact">
                <span className="bg-orange-brand text-white px-12 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-orange-dark hover:scale-105 active:scale-95 transition-all duration-300 inline-block cursor-pointer shadow-xl shadow-orange-brand/25" data-testid="link-partner-contact">
                  Partner With Us
                </span>
              </Link>
            </FadeIn>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-brand/8 rounded-full blur-[200px] translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[200px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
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
