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
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-[#1a1a1a]/98 backdrop-blur-md shadow-lg" : "bg-[#1a1a1a]/95 backdrop-blur-sm"}`}>
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/">
            <div className="cursor-pointer group">
              <h1 className="text-2xl font-black italic tracking-tight text-white group-hover:text-orange-brand transition-colors leading-none">
                HSNACK
              </h1>
              <p className="text-[9px] font-bold tracking-[0.2em] text-white/40 uppercase mt-0.5">
                By Hara Foods & Nutrition
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link key={item.label} href={item.href}>
                <span className={`text-sm font-semibold tracking-wide transition-colors cursor-pointer ${location === item.href ? "text-orange-brand" : "text-white/70 hover:text-orange-brand"}`}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/partnerships">
              <span className="hidden sm:block bg-white/10 text-white border border-white/20 px-6 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-orange-brand hover:border-orange-brand hover:scale-105 transition-all cursor-pointer" data-testid="link-partner">
                Partner With Us
              </span>
            </Link>
            
            <button 
              onClick={() => setIsOpen(true)}
              className="md:hidden w-11 h-11 bg-orange-brand text-white rounded-full flex items-center justify-center hover:bg-orange-dark transition-all shadow-md z-50"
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[#1a1a1a]/98 backdrop-blur-xl flex items-center justify-center"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 w-11 h-11 bg-white/10 text-white rounded-full flex items-center justify-center hover:bg-orange-brand hover:rotate-90 transition-all"
              data-testid="button-close-menu"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="container mx-auto px-6 flex flex-col items-center justify-center h-full max-h-[80vh] text-center">
              <div className="flex flex-col justify-center items-center space-y-6 w-full max-w-lg">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.08 }}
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
                      className="cursor-pointer"
                    >
                      <span className="block text-4xl md:text-5xl font-black tracking-tight transition-colors text-white/30 hover:text-orange-brand transform duration-300">
                        {item.label}
                      </span>
                    </a>
                  </motion.div>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 flex gap-4 pt-8"
                >
                  <a href="#" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-orange-brand hover:text-white transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-orange-brand hover:text-white transition-all">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-orange-brand hover:text-white transition-all">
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
