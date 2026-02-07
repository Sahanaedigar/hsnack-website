import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { X, Instagram, Linkedin, Twitter, Phone, Mail, ArrowRight, Menu } from "lucide-react";
import { useState, useEffect } from "react";

export function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const menuItems = [
    { label: "Home", href: "/", color: "hover:text-primary" },
    { label: "Products", href: "/products", color: "hover:text-orange-500" },
    { label: "About Us", href: "/about", color: "hover:text-emerald-600" },
    { label: "Contact", href: "/#contact", color: "hover:text-blue-500" },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border/40 transition-all duration-300">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/">
            <div className="flex flex-col cursor-pointer group">
              <div className="text-3xl font-sans font-black italic tracking-tighter text-primary leading-none group-hover:opacity-80 transition-opacity">
                HSNACK
              </div>
              <div className="h-px bg-primary/20 w-full my-1"></div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
                BY HARA FOODS & NUTRITION
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/#partner" className="hidden sm:block bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-bold tracking-wide uppercase hover:bg-primary/90 transition-colors shadow-sm">
              Partner With Us
            </Link>
            
            <button 
              onClick={() => setIsOpen(true)}
              className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg z-50"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 w-12 h-12 bg-white text-primary rounded-full flex items-center justify-center hover:rotate-90 transition-all shadow-lg border border-border"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center h-full max-h-[80vh]">
              <div className="space-y-4 hidden md:block">
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-muted-foreground mb-8">Featured Collection</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Link href="/products">
                    <div className="group relative aspect-square bg-orange-50 rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all">
                      <img src="/images/hsnack-packet-peri.png" alt="Peri Peri" className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                      <div className="absolute bottom-4 left-4 font-bold text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">Peri Peri</div>
                    </div>
                  </Link>
                  <Link href="/products">
                    <div className="group relative aspect-square bg-emerald-50 rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all">
                      <img src="/images/hsnack-packet-pudina.png" alt="Minty Pudina" className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                      <div className="absolute bottom-4 left-4 font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">Minty Pudina</div>
                    </div>
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-2">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link href={item.href}>
                      <span className={`block text-6xl md:text-8xl font-black italic tracking-tighter cursor-pointer transition-colors ${item.color} ${location === item.href ? 'text-primary' : 'text-foreground/20 hover:text-foreground'}`}>
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-12 flex gap-6 pt-12 border-t border-border/20"
                >
                  <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}