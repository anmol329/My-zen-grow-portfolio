import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Mail, Instagram, X } from "lucide-react";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-3 mb-2"
          >
            <a
              href="mailto:rajfut45anm@gmail.com"
              className="flex items-center gap-3 p-3 glass-card rounded-2xl hover:border-brand-primary/50 transition-all group shadow-[0_0_15px_rgba(0,0,0,0.5)]"
            >
              <span className="text-sm font-medium text-white group-hover:text-brand-primary transition-colors">
                Email Us
              </span>
              <div className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center group-hover:bg-brand-primary group-hover:text-black transition-all">
                <Mail className="w-4 h-4" />
              </div>
            </a>
            
            <a
              href="https://www.instagram.com/growzenteam"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3 glass-card rounded-2xl hover:border-[#E1306C]/50 transition-all group shadow-[0_0_15px_rgba(0,0,0,0.5)]"
            >
              <span className="text-sm font-medium text-white group-hover:text-[#E1306C] transition-colors">
                Instagram
              </span>
              <div className="w-10 h-10 rounded-full bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center group-hover:bg-[#E1306C] group-hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-brand-primary text-black flex items-center justify-center shadow-[0_0_20px_rgba(162,203,139,0.4)] hover:scale-105 hover:shadow-[0_0_30px_rgba(162,203,139,0.6)] transition-all z-50 overflow-hidden relative group"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative z-10"
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative z-10"
            >
              <MessageSquare className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
