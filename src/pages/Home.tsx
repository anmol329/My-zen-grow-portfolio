import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Zap, Shield, Globe, Cpu, ChevronRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

const trustFeatures = [
  { icon: <Zap className="w-5 h-5 text-brand-primary" />, title: "Fast Delivery", desc: "Launch in days, not months." },
  { icon: <Globe className="w-5 h-5 text-brand-primary" />, title: "Free Lifetime Domain", desc: "Your .com, on us forever." },
  { icon: <Cpu className="w-5 h-5 text-brand-primary" />, title: "AI Automation Ready", desc: "Built for the future." },
  { icon: <CheckCircle2 className="w-5 h-5 text-brand-primary" />, title: "Unlimited Updates", desc: "We manage it for you." },
  { icon: <Shield className="w-5 h-5 text-brand-primary" />, title: "Hosting Support", desc: "Secure & scalable." },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center pt-20 pb-32">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-primary/30 text-brand-primary mb-8" style={{ boxShadow: '0 0 20px rgba(162,203,139,0.15)' }}>
                <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
                <span className="text-sm font-medium tracking-wide uppercase">Web Design Refined</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-8">
                Websites That Make Your Business Look <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-primary">Premium</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
                We build high-converting AI-powered modern websites for startups, creators, agencies, and local businesses. Stand out instantly.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/contact" className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  Book Free Consultation
                </Link>
                <Link to="/portfolio" className="px-8 py-4 rounded-full glass border-white/20 hover:bg-white/10 transition-colors flex items-center gap-2 group">
                  View Portfolio
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Right Visual (Abstract Floating UI) */}
            <div className="relative h-[600px] hidden lg:block perspective-1000">
              <motion.div
                animate={{ y: [-15, 15, -15], rotateY: [-5, 5, -5], rotateX: [2, -2, 2] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center transform-style-3d"
              >
                {/* Main Dashboard Panel */}
                <div className="relative w-full max-w-lg aspect-video glass-card rounded-2xl p-6 border border-brand-primary/20 bg-brand-dark/80 z-20">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="text-xs text-brand-primary/70 font-mono">AI_GENERATOR_V3.1</div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-8 w-1/3 bg-white/10 rounded-md animate-pulse" />
                    <div className="h-4 w-full bg-white/5 rounded-md" />
                    <div className="h-4 w-5/6 bg-white/5 rounded-md" />
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      <div className="h-24 glass rounded-xl border border-brand-primary/10" />
                      <div className="h-24 glass rounded-xl border border-brand-primary/10" />
                      <div className="h-24 glass rounded-xl border border-brand-primary/10" />
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  className="absolute -right-12 -top-12 w-64 p-4 glass-card rounded-xl border border-white/10 z-30"
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Conversion Rate</div>
                      <div className="text-2xl font-bold text-brand-primary">+124%</div>
                    </div>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary w-3/4" />
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute -left-8 -bottom-8 w-56 p-4 glass-card rounded-xl border border-white/10 z-10"
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                >
                  <div className="text-xs text-gray-400 mb-2 font-mono uppercase tracking-wider">System Status</div>
                  <div className="flex items-center gap-2 text-sm text-green-400">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    All systems optimal
                  </div>
                </motion.div>
                
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ opacity: [0.3, 1, 0.3], y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent" />
        </motion.div>
      </section>

      {/* Brand Logo Section */}
      <section className="py-12 relative z-20">
        <div className="container mx-auto px-6 max-w-7xl flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-5 p-5 md:p-6 rounded-3xl bg-[#0A0A0A]/80 backdrop-blur-xl border border-brand-primary/40 shadow-2xl neon-glow-hover transition-all cursor-default relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-2xl overflow-hidden glass border border-brand-primary/20 bg-brand-black flex items-center justify-center p-1 relative z-10 shadow-[0_0_15px_rgba(162,203,139,0.2)]">
                <img 
                  src="/logo.png" 
                  alt="ZEN GROW Logo" 
                  className="w-full h-full object-contain rounded-xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.classList.add('fallback-logo');
                  }}
                />
                <style>{`
                  .fallback-logo::after {
                    content: 'ZG';
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #A2CB8B;
                    font-family: 'Space Grotesk', sans-serif;
                    letter-spacing: -1px;
                  }
                `}</style>
              </div>
              
              <div className="relative z-10">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2 mb-1">
                  ZEN GROW
                  <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse shadow-[0_0_8px_#00FF66]" />
                </h2>
                <p className="text-xs md:text-sm text-brand-primary/90 font-medium tracking-wide">
                  Modern AI Web Design Studio
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 relative z-10 border-t border-white/5 bg-gradient-to-b from-brand-black to-brand-dark">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">Why Elite Brands Choose Us</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We provide everything you need to scale your online presence effortlessly.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trustFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 glass-card rounded-2xl group hover:border-brand-primary/50 transition-all cursor-default"
              >
                <div className="w-12 h-12 rounded-full glass border-brand-primary/30 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(162,203,139,0.1)] group-hover:bg-brand-primary/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
            
            {/* Show extra visual box for layout balance */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-to-tr from-brand-primary/20 to-brand-neon/10 border border-brand-primary/30 flex flex-col items-center justify-center text-center overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-50 relative z-0" />
              <div className="relative z-10 w-full">
                <div className="text-4xl font-display font-bold text-white mb-2 text-glow">100%</div>
                <div className="text-sm font-semibold tracking-wider text-brand-primary uppercase">Satisfaction</div>
                <Link to="/services" className="mt-6 inline-flex items-center justify-center gap-2 text-sm text-white hover:text-brand-neon transition-colors group-hover:gap-3">
                  See Our Process <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
