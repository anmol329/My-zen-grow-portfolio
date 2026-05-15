import { Link } from "react-router-dom";
import { ArrowRight, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-brand-black overflow-hidden pt-24 pb-12">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2 mb-6">
              <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-primary to-brand-neon flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-brand-black" />
              </span>
              ZEN GROW
            </Link>
            <p className="text-gray-400 mb-8 max-w-sm">
              We build high-converting AI-powered modern websites for startups, creators, agencies, and local businesses.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/growzenteam" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass hover:bg-[#E1306C] hover:text-white flex items-center justify-center transition-all group">
                <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" />
              </a>
              <a href="mailto:rajfut45anm@gmail.com" className="w-10 h-10 rounded-full glass hover:bg-brand-primary hover:text-black flex items-center justify-center transition-all group">
                <Mail className="w-4 h-4 transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-display font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-brand-primary transition-colors">Premium Websites</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-brand-primary transition-colors">AI-Powered Sites</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-brand-primary transition-colors">Landing Pages</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-brand-primary transition-colors">Web Management</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-display font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-brand-primary transition-colors">About Us</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-brand-primary transition-colors">Portfolio</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-brand-primary transition-colors">Pricing</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-brand-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-display font-semibold text-white mb-6">Ready to scale?</h4>
            <p className="text-gray-400 mb-6">Join elite businesses growing with us.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 group text-brand-primary hover:text-white transition-colors">
              Book Consultation
              <span className="w-8 h-8 rounded-full border border-brand-primary/30 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-black transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Zen Grow. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
