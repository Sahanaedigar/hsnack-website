import { NavigationMenu } from "@/components/navigation-menu";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

export default function Partnerships() {
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
      <NavigationMenu />
      
      {/* Spacer for fixed nav */}
      <div className="h-24" />

      {/* Partner Section */}
      <section className="min-h-[calc(100vh-6rem)] flex items-center py-20 bg-primary text-primary-foreground relative overflow-hidden">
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
            
            <Link href="/#contact">
              <span className="bg-white text-primary px-10 py-4 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-secondary transition-colors inline-block cursor-pointer">
                Partner With Us
              </span>
            </Link>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
      </section>
    </div>
  );
}