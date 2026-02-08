import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { X, Instagram, Linkedin, Twitter, Menu } from "lucide-react";
import { useState, useEffect } from "react";

export function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useLocation();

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
    { label: "Why HSNACK", href: "/why-hsnack", color: "hover:text-primary" },
    { label: "About Us", href: "/about", color: "hover:text-emerald-600" },
    { label: "Contact", href: "/contact", color: "hover:text-blue-500" },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/">
            <div className="flex flex-col cursor-pointer group">
              <div className="text-3xl font-sans font-black italic tracking-tighter text-white leading-none group-hover:text-orange-500 transition-colors">
                HSNACK
              </div>
              <div className="h-px bg-white/20 w-full my-1 group-hover:bg-orange-500/50 transition-colors"></div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase group-hover:text-white transition-colors">
                BY HARA FOODS & NUTRITION
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/partnerships">
              <span className="hidden sm:block bg-white/10 text-white px-6 py-2.5 rounded-full border border-white/10 text-xs font-bold tracking-widest uppercase hover:bg-white/20 hover:scale-105 transition-all shadow-sm cursor-pointer">
                Partner With Us
              </span>
            </Link>
            
            <button 
              onClick={() => setIsOpen(true)}
              className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-500 hover:scale-110 transition-all shadow-lg shadow-orange-500/20 z-50"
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
            className="fixed inset-0 z-[100] bg-neutral-950/95 backdrop-blur-xl flex items-center justify-center"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center hover:bg-white hover:text-black hover:rotate-90 transition-all shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="container mx-auto px-6 flex flex-col items-center justify-center h-full max-h-[80vh] text-center">
              
              <div className="flex flex-col justify-center items-center space-y-4 w-full max-w-lg">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.1 }}
                    className="w-full"
                  >
                    <a 
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        
                        if (item.href.includes('#')) {
                          const [path, hash] = item.href.split('#');
                          // If we're on the same path, just scroll
                          if (location === path || (path === "/" && location === "/")) {
                            const element = document.getElementById(hash);
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth' });
                            }
                          } else {
                            // If different path, navigate then hash
                            setLocation(path || '/');
                            setTimeout(() => {
                              const element = document.getElementById(hash);
                              if (element) {
                                element.scrollIntoView({ behavior: 'smooth' });
                              }
                            }, 100);
                          }
                        } else {
                          setLocation(item.href);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <span className={`block text-5xl md:text-7xl font-black italic tracking-tighter transition-colors text-neutral-600 hover:text-white hover:scale-105 transform duration-300`}>
                        {item.label}
                      </span>
                    </a>
                  </motion.div>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-12 flex gap-4 pt-12"
                >
                  <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                    <Twitter className="w-6 h-6" />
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