import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Trophy, Users, Clock, Target } from "lucide-react";

const stats = [
  { value: "40+", label: "Websites Launched", icon: <Target className="w-6 h-6" /> },
  { value: "100%", label: "Client Satisfaction", icon: <Trophy className="w-6 h-6" /> },
  { value: "24/7", label: "Premium Support", icon: <Users className="w-6 h-6" /> },
  { value: "2x", label: "Average Conversion Increase", icon: <Clock className="w-6 h-6" /> },
];

const timeline = [
  { 
    step: "01",
    title: "Discovery & Strategy",
    desc: "We dive deep into your brand, goals, and target audience to formulate a winning digital strategy."
  },
  { 
    step: "02",
    title: "UI/UX Design",
    desc: "Crafting wireframes and high-fidelity mockups that command attention and drive conversions."
  },
  { 
    step: "03",
    title: "Development & AI Integration",
    desc: "Building your website with modern frameworks and integrating smart AI capabilities."
  },
  { 
    step: "04",
    title: "Launch & Scale",
    desc: "Rigorous testing, deployment on premium hosting, and ongoing support for continuous growth."
  }
];

export default function About() {
  return (
    <div className="pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Mission Section */}
        <section className="mb-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-primary/30 text-brand-primary mb-6">
                <span className="text-sm font-medium tracking-wide uppercase">Who We Are</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-[1.1]">
                We build powerful internet presences.
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed font-serif italic mb-8 border-l-2 border-brand-primary pl-6">
                "ZEN GROW helps businesses build a powerful internet presence with modern AI-powered websites designed to impress customers and grow brands."
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                In a digital world flooded with generic templates, standing out requires intention, craftsmanship, and cutting-edge technology. We exist to give ambitious founders and elite businesses the premium digital footprint they deserve.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:text-brand-neon transition-colors">
                Work with our team <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative h-[600px] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(162,203,139,0.15)]"
            >
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600" 
                alt="Futuristic server room or AI concept" 
                className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-32">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 glass-card border-brand-primary/20 rounded-2xl text-center"
              >
                <div className="inline-flex items-center justify-center p-3 rounded-full bg-brand-primary/10 text-brand-primary mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Process Timeline */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Our Proven Process</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">From concept to deployment, we follow a rigorous framework to ensure excellence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative p-8 glass border-t-2 border-t-transparent hover:border-t-brand-primary rounded-xl transition-all h-full"
              >
                <div className="text-6xl font-display font-black text-white/5 absolute top-1 right-4 select-none">
                  {item.step}
                </div>
                <div className="text-brand-primary font-mono mb-4 text-sm font-semibold tracking-widest uppercase">Phase {item.step}</div>
                <h3 className="text-xl font-bold mb-4 text-white relative z-10">{item.title}</h3>
                <p className="text-gray-400 text-sm relative z-10 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
