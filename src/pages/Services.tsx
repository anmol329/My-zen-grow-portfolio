import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Globe, Cpu, LayoutTemplate, MonitorSmartphone, RefreshCw, Layers, Server, ArrowRight } from "lucide-react";

const services = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Premium Business Websites",
    desc: "Custom-designed platforms that establish authority and drive serious growth for your business.",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "AI-Powered Websites",
    desc: "Next-gen websites integrating AI for automation, smart chatbots, and dynamic personalization.",
  },
  {
    icon: <LayoutTemplate className="w-6 h-6" />,
    title: "Portfolio Websites",
    desc: "Stand out as a creator or agency with a stunning, highly interactive digital portfolio.",
  },
  {
    icon: <MonitorSmartphone className="w-6 h-6" />,
    title: "Landing Pages",
    desc: "High-converting, single-page experiences engineered specifically for your marketing campaigns.",
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Website Redesign",
    desc: "Transform your outdated site into a modern, lightning-fast experience.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Website Management",
    desc: "Leave the updates, security, and maintenance to us while you focus on your business.",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Hosting & Domain Setup",
    desc: "Enterprise-grade infrastructure ensuring your site is always fast, secure, and online.",
  },
];

export default function Services() {
  return (
    <div className="pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-primary/30 text-brand-primary mb-6"
          >
            <span className="text-sm font-medium tracking-wide uppercase">Our Services</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Capabilities engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-neon">scale.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl"
          >
            From high-end aesthetic design to cutting-edge AI infrastructure, we provide the digital foundations for modern elite brands.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-8 glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 neon-glow-hover flex flex-col h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex-1">
                <div className="w-14 h-14 rounded-xl glass border-brand-primary/30 flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 group-hover:text-brand-neon transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 font-display text-white group-hover:text-brand-primary transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-8">{service.desc}</p>
              </div>

              <div className="relative z-10 mt-auto pt-6 border-t border-white/10">
                <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase text-white group-hover:text-brand-primary transition-colors">
                  Start Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
          
          {/* CTA Card to balance the grid (since we have 7 services, making it 8 items total) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 7 * 0.1 }}
            className="group relative p-8 rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center bg-brand-primary text-black h-full shadow-[0_0_30px_rgba(162,203,139,0.3)] transition-transform hover:-translate-y-2"
          >
            <h3 className="text-2xl font-bold mb-4 font-display">Need something custom?</h3>
            <p className="mb-8 font-medium opacity-80">Let's discuss your unique requirements.</p>
            <Link to="/contact" className="px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-brand-dark transition-colors inline-flex items-center gap-2">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
