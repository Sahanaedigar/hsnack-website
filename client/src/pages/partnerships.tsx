import { NavigationMenu } from "@/components/navigation-menu";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

export default function Partnerships() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream font-sans">
      <NavigationMenu />
      
      <div className="h-20" />

      <section className="min-h-[calc(100vh-5rem)] flex items-center py-20 bg-green-dark text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h2 className="text-5xl md:text-7xl font-sans font-black italic tracking-tight mb-8 leading-[0.9]" data-testid="text-partnerships-heading">
              PARTNERSHIPS & <br/>BULK ORDERS.
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl leading-relaxed">
              Join the HSnack network. We serve corporate pantries, gyms, institutions, and retail partners across India with custom healthy snacking solutions.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {["Corporate Gifting", "Gyms & Cafes", "Institutional Supply", "Retail Partnerships"].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-orange-300" />
                  </div>
                  <span className="font-bold tracking-widest text-sm uppercase">{item}</span>
                </div>
              ))}
            </div>
            
            <Link href="/contact">
              <span className="bg-orange-brand text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-orange-dark hover:scale-105 transition-all inline-block cursor-pointer shadow-lg" data-testid="link-partner-contact">
                Partner With Us
              </span>
            </Link>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-brand/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
      </section>
    </div>
  );
}
