import { NavigationMenu } from "@/components/navigation-menu";
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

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

      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-green-dark mb-8" data-testid="text-contact-heading">
                Get In Touch
              </h2>
              <p className="text-lg text-muted-foreground mb-12 max-w-md">
                For sales enquiries, bulk orders, or product support, reach out to our headquarters.
              </p>
               
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-green-brand/10 flex items-center justify-center text-green-brand">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Email Us</div>
                    <a href="mailto:rvijayar5996@gmail.com" className="text-lg font-medium text-foreground hover:text-green-brand transition-colors" data-testid="link-email">rvijayar5996@gmail.com</a>
                  </div>
                </div>
                 
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-brand/10 flex items-center justify-center text-orange-brand">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Call Us</div>
                    <a href="tel:+919743915394" className="text-lg font-medium text-foreground hover:text-green-brand transition-colors" data-testid="link-phone">+91 9743915394</a>
                  </div>
                </div>
                 
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-green-brand/10 flex items-center justify-center text-green-brand">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Visit Us</div>
                    <p className="text-lg font-medium text-foreground">Bangalore, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-4">Follow Us</div>
                <div className="flex gap-3">
                  {[Instagram, Linkedin, Twitter, Phone].map((Icon, i) => (
                    <a key={i} href="#" className="w-11 h-11 rounded-full border border-green-brand/20 flex items-center justify-center text-green-brand hover:bg-green-brand hover:text-white hover:border-green-brand transition-all">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 bg-cream-light p-10 rounded-3xl border border-green-brand/10 shadow-sm">
              <form onSubmit={handleContactSubmit} className="space-y-6" data-testid="form-contact">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="w-full border-b-2 border-border py-3 focus:outline-none focus:border-green-brand transition-colors bg-transparent text-foreground"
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
                      className="w-full border-b-2 border-border py-3 focus:outline-none focus:border-green-brand transition-colors bg-transparent text-foreground"
                      data-testid="input-email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Message</label>
                  <textarea 
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    className="w-full border-b-2 border-border py-3 focus:outline-none focus:border-green-brand transition-colors bg-transparent resize-none text-foreground"
                    data-testid="input-message"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-green-brand text-white py-4 text-sm font-bold tracking-widest uppercase hover:bg-green-dark transition-colors disabled:opacity-70 rounded-xl"
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Sending..." : "Send Enquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-green-dark py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <img src="/images/hsnack-logo.png" alt="HSNACK - Hara Foods & Nutrition" className="h-12 w-auto object-contain mb-6" />
              <p className="text-white/50 max-w-xs">
                HARA Foods & Nutrition Pvt. Ltd.<br/>
                Building a healthier India, one bite at a time.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-sm tracking-widest uppercase">Company</h4>
              <ul className="space-y-3 text-white/50">
                <li><a href="/about" className="hover:text-orange-300 transition-colors">About Us</a></li>
                <li><a href="/why-hsnack" className="hover:text-orange-300 transition-colors">Why HSnack</a></li>
                <li><a href="/products" className="hover:text-orange-300 transition-colors">Products</a></li>
                <li><a href="/contact" className="hover:text-orange-300 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 text-sm tracking-widest uppercase">Connect</h4>
              <ul className="space-y-3 text-white/50">
                <li><a href="#" className="hover:text-orange-300 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-orange-300 transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-orange-300 transition-colors">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/30">
            <p>&copy; {new Date().getFullYear()} HARA Foods & Nutrition Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
