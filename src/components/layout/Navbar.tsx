import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

const links = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-brand-black/80 backdrop-blur-md border-white/10 shadow-lg py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <nav className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-primary to-brand-neon flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-brand-black" />
            </span>
            ZEN GROW
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-primary",
                  location.pathname === link.href ? "text-white" : "text-gray-400"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/dashboard"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Client Login
            </Link>
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-full font-medium overflow-hidden transition-all hover:scale-105"
            >
              <span className="relative z-10">Start Project</span>
              <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-xl border-b border-white/10 p-6 md:hidden flex flex-col gap-4"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-white/10 w-full my-2" />
          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium text-gray-300"
          >
            Client Login
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="w-full py-3 bg-brand-primary text-black rounded-xl font-medium text-center mt-2"
          >
            Start Project
          </Link>
        </motion.div>
      )}
    </header>
  );
}
