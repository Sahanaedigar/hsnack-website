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
    <div className="min-h-screen bg-stone-950 text-white font-sans">
      <NavigationMenu />
      
      {/* Spacer for fixed nav */}
      <div className="h-24" />

      {/* Contact Section */}
      <section className="py-24 bg-stone-950">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
               <h2 className="text-4xl md:text-5xl font-sans font-black italic tracking-tight text-white mb-8">
                 CONTACT OUR TEAM.
               </h2>
               <p className="text-lg text-stone-400 mb-12 max-w-md">
                 For sales enquiries, bulk orders, or product support, reach out to our headquarters.
               </p>
               
               <div className="space-y-8">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-primary">
                     <Mail className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-stone-500 uppercase mb-1">Email Us</div>
                     <a href="mailto:rvijayar5996@gmail.com" className="text-lg font-medium text-white hover:text-primary transition-colors">rvijayar5996@gmail.com</a>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-primary">
                     <Phone className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-stone-500 uppercase mb-1">Call Us</div>
                     <a href="tel:+919743915394" className="text-lg font-medium text-white hover:text-primary transition-colors">+91 9743915394</a>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-primary">
                     <MapPin className="w-5 h-5" />
                   </div>
                   <div>
                     <div className="text-xs font-bold tracking-widest text-stone-500 uppercase mb-1">Visit Us</div>
                     <p className="text-lg font-medium text-white">BANGALORE, INDIA</p>
                   </div>
                 </div>
               </div>

               <div className="mt-12">
                 <div className="text-xs font-bold tracking-widest text-stone-500 uppercase mb-4">Follow Us</div>
                 <div className="flex gap-4">
                   <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Instagram className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Linkedin className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Twitter className="w-5 h-5" />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                     <Phone className="w-5 h-5" />
                   </a>
                 </div>
               </div>
            </div>
            
            <div className="lg:w-1/2 bg-stone-900 p-10 border border-white/10 shadow-sm">
               <form onSubmit={handleContactSubmit} className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-xs font-bold tracking-widest text-stone-400 uppercase">Full Name</label>
                     <input 
                       type="text" 
                       required
                       value={contactForm.name}
                       onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                       className="w-full border-b border-white/20 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-white"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold tracking-widest text-stone-400 uppercase">Email Address</label>
                     <input 
                       type="email" 
                       required
                       value={contactForm.email}
                       onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                       className="w-full border-b border-white/20 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-white"
                     />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold tracking-widest text-stone-400 uppercase">Message</label>
                   <textarea 
                     rows={4}
                     required
                     value={contactForm.message}
                     onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                     className="w-full border-b border-white/20 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent resize-none text-white"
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
      <footer className="bg-stone-950 py-16 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-serif font-bold tracking-tight text-white mb-6">
                HARA<span className="text-white/80 font-normal">FOODS</span>
              </div>
              <p className="text-stone-400 max-w-xs">
                HARA Foods & Nutrition Pvt. Ltd.<br/>
                Building a healthier India, one bite at a time.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Company</h4>
              <ul className="space-y-3 text-stone-400">
                <li><a href="#" className="hover:text-primary">About Us</a></li>
                <li><a href="#" className="hover:text-primary">Our Story</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
                <li><a href="/contact" className="hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Connect</h4>
              <ul className="space-y-3 text-stone-400">
                <li><a href="#" className="hover:text-primary">Instagram</a></li>
                <li><a href="#" className="hover:text-primary">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
            <p>&copy; 2026 HARA Foods & Nutrition Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}