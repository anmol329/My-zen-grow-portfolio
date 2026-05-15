import { motion, AnimatePresence } from "motion/react";
import { Mail, Send, CheckCircle2, Instagram } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-primary/30 text-brand-primary mb-6">
              <span className="text-sm font-medium tracking-wide uppercase">Let's Connect</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Ready to upgrade your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-neon">brand?</span>
            </h1>
            <p className="text-gray-400 text-lg mb-12 max-w-md leading-relaxed">
              Drop us a message and we'll get back to you within 24 hours. Let's discuss how we can build something extraordinary.
            </p>

            <div className="p-4 mb-10 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-sm font-medium flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-brand-neon animate-pulse shrink-0" />
              For communication, contact only through Instagram or Email.
            </div>

            <div className="space-y-6 mb-12">
              <a href="https://www.instagram.com/growzenteam" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-2xl glass-card hover:border-[#E1306C]/50 hover:bg-[#E1306C]/5 transition-all group">
                <div className="w-12 h-12 rounded-full bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#E1306C] group-hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Instagram</div>
                  <div className="font-semibold text-white group-hover:text-[#E1306C] transition-colors">@growzenteam</div>
                </div>
              </a>

              <a href="mailto:rajfut45anm@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl glass-card hover:border-brand-primary hover:bg-brand-primary/5 transition-all group pointer-events-auto">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-black transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Email Us</div>
                  <div className="font-semibold text-white group-hover:text-brand-primary transition-colors">rajfut45anm@gmail.com</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 md:p-10 glass-card rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-[80px]" />
            
            <h3 className="text-2xl font-bold font-display mb-8 text-white relative z-10">Send a message</h3>
            
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-brand-primary/20 flex items-center justify-center mb-6 text-brand-primary relative">
                      <div className="absolute inset-0 rounded-full bg-brand-primary/20 animate-ping" />
                      <CheckCircle2 className="w-10 h-10 relative z-10" />
                    </div>
                    <h4 className="text-2xl font-display font-bold text-white mb-2">Message Sent</h4>
                    <p className="text-gray-400">Your message has been sent successfully. We will get back to you soon.</p>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6" 
                    onSubmit={handleSubmit}
                  >
                    <div className="relative">
                      <input required type="text" id="contact-name" className="peer w-full bg-brand-black/50 border border-white/10 rounded-xl px-4 pb-2 pt-6 text-white focus:outline-none focus:border-brand-primary transition-colors focus:shadow-[0_0_15px_rgba(162,203,139,0.2)] placeholder-transparent" placeholder="John Doe" />
                      <label htmlFor="contact-name" className="absolute left-4 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-0 peer-focus:text-xs peer-focus:text-brand-primary -translate-y-1/2 bg-transparent pointer-events-none origin-left scale-75 peer-placeholder-shown:scale-100 peer-focus:scale-75">Name</label>
                    </div>
                    
                    <div className="relative">
                      <input required type="email" id="contact-email" className="peer w-full bg-brand-black/50 border border-white/10 rounded-xl px-4 pb-2 pt-6 text-white focus:outline-none focus:border-brand-primary transition-colors focus:shadow-[0_0_15px_rgba(162,203,139,0.2)] placeholder-transparent" placeholder="john@example.com" />
                      <label htmlFor="contact-email" className="absolute left-4 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-0 peer-focus:text-xs peer-focus:text-brand-primary -translate-y-1/2 bg-transparent pointer-events-none origin-left scale-75 peer-placeholder-shown:scale-100 peer-focus:scale-75">Email Address</label>
                    </div>
                    
                    <div className="relative">
                      <select required id="contact-business" defaultValue="" className="peer w-full bg-brand-black/50 border border-white/10 rounded-xl px-4 pb-2 pt-6 text-white focus:outline-none focus:border-brand-primary transition-colors focus:shadow-[0_0_15px_rgba(162,203,139,0.2)] appearance-none">
                        <option value="" disabled className="text-gray-500">Select your business type</option>
                        <option value="startup">Startup</option>
                        <option value="agency">Agency</option>
                        <option value="creator">Creator / Influencer</option>
                        <option value="ecommerce">E-commerce</option>
                        <option value="local">Local Business</option>
                        <option value="other">Other</option>
                      </select>
                      <label htmlFor="contact-business" className="absolute left-4 top-2 text-brand-primary text-xs -translate-y-1/2 bg-transparent pointer-events-none origin-left scale-75">Business Type</label>
                    </div>

                    <div className="relative">
                      <textarea required id="contact-details" rows={4} className="peer w-full bg-brand-black/50 border border-white/10 rounded-xl px-4 pb-2 pt-6 text-white focus:outline-none focus:border-brand-primary transition-colors focus:shadow-[0_0_15px_rgba(162,203,139,0.2)] resize-none placeholder-transparent" placeholder="Tell us about your project..."></textarea>
                      <label htmlFor="contact-details" className="absolute left-4 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-6 peer-focus:top-4 peer-focus:text-xs peer-focus:text-brand-primary -translate-y-1/2 bg-transparent pointer-events-none origin-left scale-75 peer-placeholder-shown:scale-100 peer-focus:scale-75">Project Details</label>
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-brand-primary text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white hover:scale-[1.02] transition-all group disabled:opacity-70 disabled:hover:scale-100 disabled:hover:bg-brand-primary"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Send Request <Send className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
