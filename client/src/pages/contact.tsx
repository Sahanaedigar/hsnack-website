import { NavigationMenu } from "@/components/navigation-menu";
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setContactForm({ name: "", email: "", message: "" });
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. We'll get back to you shortly.",
        duration: 5000,
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <NavigationMenu />
      
      {/* Spacer for fixed nav */}
      <div className="h-24" />

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
               <h2 className="text-4xl md:text-5xl font-sans font-black italic tracking-tight text-primary mb-8">
                 CONTACT OUR TEAM.
               </h2>
               <p className="text-lg text-muted-foreground mb-12 max-w-md">
                 For sales enquiries, bulk orders, or product support, reach out to our headquarters.
               </p>
               
               <div className="space-y-8">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary">
                     <Mail className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Email Us</div>
                     <a href="mailto:rvijayar5996@gmail.com" className="text-lg font-medium text-foreground hover:text-primary transition-colors">rvijayar5996@gmail.com</a>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary">
                     <Phone className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Call Us</div>
                     <a href="tel:+919743915394" className="text-lg font-medium text-foreground hover:text-primary transition-colors">+91 9743915394</a>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary">
                     <MapPin className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Visit Us</div>
                     <p className="text-lg font-medium text-foreground">BANGALORE, INDIA</p>
                   </div>
                 </div>
               </div>

               <div className="mt-12">
                 <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-4">Follow Us</div>
                 <div className="flex gap-4">
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Instagram className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Linkedin className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Twitter className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Phone className="w-5 h-5" />
                   </a>
                 </div>
               </div>
            </div>
            
            <div className="lg:w-1/2 bg-white p-10 border border-border/40 shadow-sm">
               <form onSubmit={handleContactSubmit} className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Full Name</label>
                     <input 
                       type="text" 
                       required
                       value={contactForm.name}
                       onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                       className="w-full border-b border-border py-2 focus:outline-none focus:border-primary transition-colors bg-transparent"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Email Address</label>
                     <input 
                       type="email" 
                       required
                       value={contactForm.email}
                       onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                       className="w-full border-b border-border py-2 focus:outline-none focus:border-primary transition-colors bg-transparent"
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
                     className="w-full border-b border-border py-2 focus:outline-none focus:border-primary transition-colors bg-transparent resize-none"
                   ></textarea>
                 </div>
                 <button 
                   type="submit" 
                   disabled={isSubmitting}
                   className="w-full bg-primary text-primary-foreground py-4 text-sm font-bold tracking-widest uppercase hover:bg-primary/90 transition-colors disabled:opacity-70"
                 >
                   {isSubmitting ? "Sending..." : "Send Enquiry"}
                 </button>
               </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-16 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-serif font-bold tracking-tight text-primary mb-6">
                HARA<span className="text-foreground/80 font-normal">FOODS</span>
              </div>
              <p className="text-muted-foreground max-w-xs">
                HARA Foods & Nutrition Pvt. Ltd.<br/>
                Building a healthier India, one bite at a time.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-6">Company</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About Us</a></li>
                <li><a href="#" className="hover:text-primary">Our Story</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
                <li><a href="/contact" className="hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-6">Connect</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Instagram</a></li>
                <li><a href="#" className="hover:text-primary">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; 2026 HARA Foods & Nutrition Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}