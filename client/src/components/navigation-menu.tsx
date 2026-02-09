import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { X, Instagram, Linkedin, Twitter, Menu } from "lucide-react";
import { useState, useEffect } from "react";

export function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Why HSNACK", href: "/why-hsnack" },
    { label: "About Us", href: "/about" },
    { label: "Partnerships", href: "/partnerships" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-green-dark shadow-lg shadow-green-dark/20" : "bg-green-dark/95 backdrop-blur-sm"}`}>
        <div className="container mx-auto px-6 md:px-8 h-20 flex items-center justify-between">
          <Link href="/">
            <div className="cursor-pointer group select-none">
              <h1 className="text-2xl font-black italic tracking-tight text-white group-hover:text-orange-brand transition-colors duration-300 leading-none">
                HSNACK
              </h1>
              <p className="text-[9px] font-bold tracking-[0.2em] text-white/40 uppercase mt-0.5 group-hover:text-white/60 transition-colors duration-300">
                By Hara Foods & Nutrition
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-5">
            <Link href="/partnerships">
              <span className="hidden sm:block bg-white/10 text-white border border-white/15 px-7 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-orange-brand hover:border-orange-brand hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer backdrop-blur-sm" data-testid="link-partner">
                Partner With Us
              </span>
            </Link>
            
            <button 
              onClick={() => setIsOpen(true)}
              className="w-11 h-11 bg-orange-brand text-white rounded-full flex items-center justify-center hover:bg-orange-dark hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg shadow-orange-brand/30 z-50"
              data-testid="button-menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 3rem) 2.5rem)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-green-dark flex items-center justify-center"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center hover:bg-orange-brand hover:rotate-90 active:scale-90 transition-all duration-300"
              data-testid="button-close-menu"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="container mx-auto px-8 flex flex-col items-center justify-center h-full max-h-[85vh] text-center">
              <div className="flex flex-col justify-center items-center space-y-5 w-full max-w-lg">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: 0.1 + index * 0.06, duration: 0.4, ease: "easeOut" }}
                    className="w-full"
                  >
                    <a 
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        if (item.href.includes('#')) {
                          const [path, hash] = item.href.split('#');
                          if (location === path || (path === "/" && location === "/")) {
                            const element = document.getElementById(hash);
                            if (element) element.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            setLocation(path || '/');
                            setTimeout(() => {
                              const element = document.getElementById(hash);
                              if (element) element.scrollIntoView({ behavior: 'smooth' });
                            }, 100);
                          }
                        } else {
                          setLocation(item.href);
                        }
                      }}
                      className="cursor-pointer group/link block py-1"
                    >
                      <span className={`block text-4xl md:text-5xl font-black tracking-tight transition-all duration-300 ${location === item.href ? "text-orange-brand translate-x-2" : "text-white/25 hover:text-white hover:translate-x-4 group-hover/link:text-white"}`}>
                        {item.label}
                      </span>
                    </a>
                  </motion.div>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  className="mt-10 flex gap-4 pt-6 border-t border-white/10"
                >
                  {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-orange-brand hover:border-orange-brand hover:text-white hover:scale-110 active:scale-95 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
