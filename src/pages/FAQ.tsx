import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How long does it take?",
    a: "A typical professional website takes 1-2 weeks from concept to launch. Complex web apps or premium e-commerce solutions may take 3-4 weeks depending on the requirements."
  },
  {
    q: "Do you provide hosting?",
    a: "Yes. All our plans can include enterprise-grade hosting securely configured to keep your website lightning fast and secure at all times."
  },
  {
    q: "Is domain included?",
    a: "Yes! A free lifetime custom domain (.com, .net, .org) is included in our Professional and Premium plans."
  },
  {
    q: "Can I update the website later?",
    a: "Absolutely. We provide a custom CMS (Content Management System) or admin dashboard where you can easily modify text, images, and add new portfolio items without touching a single line of code."
  },
  {
    q: "Is it mobile responsive?",
    a: "100%. Every website we build is developed mobile-first, ensuring it looks and performs perfectly across all devices and screen sizes."
  },
  {
    q: "Do you provide support?",
    a: "Yes, we provide ongoing premium support. From basic content updates to technical maintenance, our team is always just an email or message away."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-primary/30 text-brand-primary mb-6"
          >
            <span className="text-sm font-medium tracking-wide uppercase">Questions</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-neon">Questions</span>
          </motion.h1>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card rounded-2xl border-white/10 overflow-hidden"
              >
                <button 
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-white/5 transition-colors focus:outline-none"
                >
                  <span className={`font-semibold text-lg transition-colors ${isOpen ? 'text-brand-primary' : 'text-white'}`}>
                    {faq.q}
                  </span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-brand-primary/20 text-brand-primary' : 'glass text-gray-400'}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <Link to="/contact" className="text-brand-primary hover:text-white font-semibold underline underline-offset-4 transition-colors">
            Reach out to our team
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
