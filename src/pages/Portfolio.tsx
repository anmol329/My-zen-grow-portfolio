import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Raj AI Studio",
    category: "AI SaaS Platform",
    url: "https://rajaistudio-five.vercel.app/",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "MyGym AI",
    category: "Fitness Tech Concept",
    url: "https://mygymai.vercel.app/",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1600"
  }
];

export default function Portfolio() {
  return (
    <div className="pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-primary/30 text-brand-primary mb-6"
            >
              <span className="text-sm font-medium tracking-wide uppercase">Featured Work</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              Digital excellence, <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-neon">delivered.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg md:text-xl"
            >
              Explore our latest high-performance websites built for industry-leading brands and startups.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/contact" className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group"
            >
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden glass-card mb-6 shadow-2xl">
                {/* Browser Mockup Chrome */}
                <div className="absolute top-0 left-0 w-full h-10 bg-brand-black/80 backdrop-blur-md border-b border-white/10 flex items-center px-4 z-20">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 max-w-[200px] w-full h-5 glass rounded mx-auto flex items-center justify-center font-mono text-[10px] text-gray-500 truncate px-2">
                    {project.url.replace("https://", "")}
                  </div>
                </div>
                
                {/* Image / Content */}
                <div className="absolute inset-0 pt-10 overflow-hidden bg-brand-dark">
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10" />
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700" />
                  
                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-brand-primary text-black rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      Visit Website <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold font-display text-white mb-2">{project.title}</h3>
                  <p className="text-brand-primary uppercase tracking-wide text-sm font-semibold">{project.category}</p>
                </div>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-primary hover:text-black transition-colors">
                  <ArrowRight className="w-4 h-4 -rotate-45" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
