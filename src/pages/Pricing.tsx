import { motion } from "motion/react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "$999",
    desc: "Perfect for new businesses needing a reliable professional online presence.",
    features: [
      "5-Page Custom Layout",
      "Mobile Responsive",
      "Basic SEO Setup",
      "Contact Form Integration",
      "1 Month Free Support",
      "Fast Delivery (7 days)"
    ]
  },
  {
    name: "Professional",
    price: "$2,499",
    desc: "Advanced features and AI integration for scaling businesses and agencies.",
    isPopular: true,
    features: [
      "Unlimited Pages",
      "Advanced Premium Animations",
      "AI Chatbot Integration",
      "CMS & Blog Setup",
      "Advanced SEO Optimization",
      "Free Lifetime Domain",
      "6 Months Priority Support"
    ]
  },
  {
    name: "Premium",
    price: "$4,999+",
    desc: "Complete digital transformation with custom logic and high-end visuals.",
    features: [
      "Everything in Professional",
      "Custom Web App Functionality",
      "E-commerce/Payments Setup",
      "Dedicated Account Manager",
      "Custom AI Workflow Automations",
      "12 Months Premium Support",
      "Monthly Performance Audits"
    ]
  }
];

export default function Pricing() {
  return (
    <div className="pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-primary/30 text-brand-primary mb-6"
          >
            <span className="text-sm font-medium tracking-wide uppercase">Investment</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Simple, transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-neon">pricing.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl"
          >
            Choose the package that aligns with your growth trajectory. No hidden fees.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              className={`relative rounded-3xl p-8 h-full flex flex-col ${
                plan.isPopular 
                  ? "bg-brand-dark border-2 border-brand-primary neon-glow transform md:-translate-y-4 shadow-2xl py-12" 
                  : "glass-card border-white/10 mt-0 lg:mt-6"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-brand-primary text-black text-xs font-bold uppercase tracking-wider rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                <p className="text-gray-400 text-sm h-10 mb-6">{plan.desc}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-display font-bold text-white">{plan.price}</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.isPopular ? "text-brand-primary" : "text-gray-500"}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                to="/contact" 
                className={`w-full py-4 rounded-xl font-semibold flex justify-center items-center gap-2 transition-all ${
                  plan.isPopular 
                    ? "bg-brand-primary text-black hover:bg-white" 
                    : "bg-white/10 text-white hover:bg-white hover:text-black"
                }`}
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
