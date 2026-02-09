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
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-[#0d1f14] shadow-lg shadow-black/20" : "bg-[#0d1f14]/95 backdrop-blur-sm"}`}>
        <div className="container mx-auto px-6 md:px-8 h-24 flex items-center justify-between">
          <Link href="/">
            <div className="cursor-pointer group select-none">
              <h1 className="text-3xl md:text-4xl font-black italic tracking-tight text-white group-hover:text-orange-brand transition-colors duration-300 leading-none">
                HSNACK
              </h1>
              <p className="text-[10px] md:text-[11px] font-bold tracking-[0.2em] text-white/40 uppercase mt-1">
                By Hara Foods & Nutrition
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/partnerships">
              <span className="hidden sm:block bg-white/10 text-white border border-white/15 px-9 py-3 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-orange-brand hover:border-orange-brand hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer backdrop-blur-sm" data-testid="link-partner">
                Partner With Us
              </span>
            </Link>
            
            <button 
              onClick={() => setIsOpen(true)}
              className="w-13 h-13 bg-orange-brand text-white rounded-full flex items-center justify-center hover:bg-orange-dark hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg shadow-orange-brand/30 z-50"
              data-testid="button-menu"
            >
              <Menu className="w-6 h-6" />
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
            className="fixed inset-0 z-[100] bg-[#0d1f14] flex items-center justify-center"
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
                      <span className={`block text-4xl md:text-6xl font-serif font-bold italic tracking-wide transition-all duration-400 ${location === item.href ? "text-orange-brand scale-105" : "text-white/20 hover:text-white/80 hover:tracking-wider group-hover/link:text-white/80"}`}>
                        {item.label}
                      </span>
                    </a>
                  </motion.div>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  className="mt-12 flex gap-5 pt-8 border-t border-white/6"
                >
                  {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-11 h-11 rounded-full bg-transparent border border-white/15 flex items-center justify-center text-white/30 hover:text-orange-brand hover:border-orange-brand/50 hover:scale-110 active:scale-95 transition-all duration-400">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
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
