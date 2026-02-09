import { NavigationMenu } from "@/components/navigation-menu";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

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

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await apiRequest("POST", "/api/contact", contactForm);
      const data = await res.json();
      setContactForm({ name: "", email: "", message: "" });
      toast({
        title: "Message Sent",
        description: data.message,
        duration: 5000,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream text-foreground font-sans">
      <NavigationMenu />
      
      <div className="h-20" />

      <section className="py-24 md:py-32 bg-cream">
        <div className="container mx-auto px-6 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
            <div className="lg:w-1/2">
              <FadeIn>
                <span className="text-xs font-bold tracking-[0.3em] text-orange-brand uppercase mb-4 block">Reach Out</span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-green-dark mb-6" data-testid="text-contact-heading">
                  Get In Touch
                </h2>
                <p className="text-lg text-muted-foreground mb-14 max-w-md leading-relaxed">
                  For sales enquiries, bulk orders, or product support, reach out to our headquarters. We'd love to hear from you.
                </p>
              </FadeIn>
               
              <div className="space-y-8">
                {[
                  { icon: Mail, label: "Email Us", value: "rvijayar5996@gmail.com", href: "mailto:rvijayar5996@gmail.com", color: "bg-green-brand/10 text-green-brand", testId: "link-email" },
                  { icon: Phone, label: "Call Us", value: "+91 9743915394", href: "tel:+919743915394", color: "bg-orange-brand/10 text-orange-brand", testId: "link-phone" },
                  { icon: MapPin, label: "Visit Us", value: "Bangalore, India", href: null, color: "bg-green-brand/10 text-green-brand", testId: null }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <div className="flex items-center gap-5 group">
                      <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-lg font-medium text-foreground hover:text-green-brand transition-colors duration-300" data-testid={item.testId}>{item.value}</a>
                        ) : (
                          <p className="text-lg font-medium text-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.3}>
                <div className="mt-14">
                  <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-5">Follow Us</div>
                  <div className="flex gap-3">
                    {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                      <a key={i} href="#" className="w-12 h-12 rounded-full border border-green-brand/15 flex items-center justify-center text-green-brand hover:bg-green-brand hover:text-white hover:border-green-brand hover:scale-110 active:scale-95 transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
            
            <FadeIn delay={0.2} className="lg:w-1/2">
              <div className="bg-cream-light p-10 md:p-12 rounded-3xl border border-green-brand/8 shadow-sm hover:shadow-md transition-shadow duration-500">
                <h3 className="text-xl font-bold text-green-dark mb-8 font-serif">Send us a message</h3>
                <form onSubmit={handleContactSubmit} className="space-y-8" data-testid="form-contact">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        className="w-full border-b-2 border-border/80 py-3 focus:outline-none focus:border-green-brand transition-colors duration-300 bg-transparent text-foreground placeholder:text-muted-foreground/30"
                        placeholder="Your name"
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        className="w-full border-b-2 border-border/80 py-3 focus:outline-none focus:border-green-brand transition-colors duration-300 bg-transparent text-foreground placeholder:text-muted-foreground/30"
                        placeholder="you@example.com"
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Message</label>
                    <textarea 
                      rows={5}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      className="w-full border-b-2 border-border/80 py-3 focus:outline-none focus:border-green-brand transition-colors duration-300 bg-transparent resize-none text-foreground placeholder:text-muted-foreground/30"
                      placeholder="Tell us what you need..."
                      data-testid="input-message"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-green-brand text-white py-4.5 text-sm font-bold tracking-widest uppercase hover:bg-green-dark active:scale-[0.98] transition-all duration-300 disabled:opacity-60 rounded-2xl shadow-md shadow-green-brand/20 flex items-center justify-center gap-3"
                    data-testid="button-submit"
                  >
                    {isSubmitting ? "Sending..." : (
                      <>Send Enquiry <Send className="w-4 h-4" /></>
                    )}
                  </button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <footer className="bg-green-dark pt-20 pb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-green-brand via-orange-brand to-green-brand" />
        <div className="container mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-2xl tracking-tight leading-none mb-6 font-sans">
                <span className="font-light text-white/40">HARA</span><span className="font-bold text-white">FOODS</span>
              </h2>
              <p className="text-white/40 max-w-xs leading-relaxed text-sm">
                Building a healthier India, one bite at a time. We believe in the power of real food, honest ingredients, and sustainable sourcing.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-xs tracking-widest uppercase">Company</h4>
              <ul className="space-y-4">
                {[
                  { label: "About Us", href: "/about" },
                  { label: "Why HSnack", href: "/why-hsnack" },
                  { label: "Products", href: "/products" },
                  { label: "Contact", href: "/contact" }
                ].map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="text-white/40 hover:text-orange-300 transition-colors duration-300 text-sm">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-xs tracking-widest uppercase">Connect</h4>
              <ul className="space-y-4">
                {["Instagram", "LinkedIn", "Twitter"].map((name, i) => (
                  <li key={i}>
                    <a href="#" className="text-white/40 hover:text-orange-300 transition-colors duration-300 text-sm">{name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/25">
            <p>&copy; {new Date().getFullYear()} Hara Foods & Nutrition. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white/50 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-white/50 transition-colors duration-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
