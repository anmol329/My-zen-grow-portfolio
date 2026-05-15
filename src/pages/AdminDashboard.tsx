import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, LayoutDashboard, Briefcase, FileText, Settings, Users, MessageSquare, Image as ImageIcon, BarChart3, Plus, Search, ArrowRight } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex overflow-hidden font-sans">
      
      {/* Sidebar Navigation */}
      <div className="w-64 border-r border-white/5 bg-[#111] flex flex-col h-screen fixed left-0 top-0 pt-6">
        <div className="px-6 mb-10">
          <Link to="/" className="text-xl font-display font-bold flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-primary to-brand-neon flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-brand-black" />
            </span>
            ZEN GROW
          </Link>
          <div className="text-[10px] uppercase tracking-widest text-brand-primary/70 mt-1 font-mono">System CMS</div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-primary/10 text-brand-primary font-medium">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <Briefcase className="w-5 h-5" /> Portfolio Projects
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <FileText className="w-5 h-5" /> Web Content
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <ImageIcon className="w-5 h-5" /> Media Library
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <Settings className="w-5 h-5" /> Services & Pricing
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <MessageSquare className="w-5 h-5 flex-shrink-0" /> Contact Forms
            <span className="ml-auto w-5 h-5 rounded-full bg-brand-primary text-black text-[10px] font-bold flex items-center justify-center">3</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <Users className="w-5 h-5" /> Testimonials
          </a>
        </nav>

        <div className="p-4 border-t border-white/5 mt-auto">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all bg-white/5">
            <ArrowLeft className="w-4 h-4" /> Back to Website
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 p-8 overflow-y-auto">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, Admin</h1>
            <p className="text-gray-400 text-sm">Here's what's happening with your website today.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-[#111] border border-white/10 rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-brand-primary"
              />
            </div>
            <button className="w-10 h-10 rounded-full bg-[#111] border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-primary to-brand-neon p-0.5">
              <div className="w-full h-full bg-black rounded-full flex items-center justify-center text-xs font-bold font-display">A</div>
            </div>
          </div>
        </header>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { title: "Total Views", value: "24,892", change: "+12%", color: "text-brand-primary" },
            { title: "New Leads", value: "145", change: "+8%", color: "text-white" },
            { title: "Conversion Rate", value: "4.2%", change: "+2.1%", color: "text-brand-primary" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#111] border border-white/5 rounded-2xl p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="text-gray-400 text-sm font-medium">{stat.title}</div>
                <div className="text-xs font-medium text-brand-primary bg-brand-primary/10 px-2 py-1 rounded inline-flex items-center gap-1">
                  <BarChart3 className="w-3 h-3" /> {stat.change}
                </div>
              </div>
              <div className={`text-3xl font-display font-bold ${stat.color}`}>{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#111] border border-white/5 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg">Recent Portfolio Additions</h3>
              <button className="text-sm text-brand-primary hover:text-white transition-colors flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { name: "Raj AI Studio", date: "Today, 10:24 AM", status: "Published" },
                { name: "MyGym AI", date: "Yesterday, 3:45 PM", status: "Published" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 hover:bg-white/5 rounded-xl transition-colors border border-transparent hover:border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      <ImageIcon className="w-4 h-4 text-gray-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.date}</div>
                    </div>
                  </div>
                  <div className="text-xs px-2 py-1 bg-green-500/10 text-green-500 rounded-md font-medium border border-green-500/20">
                    {item.status}
                  </div>
                </div>
              ))}
              <button className="w-full py-3 mt-2 border border-dashed border-white/20 rounded-xl text-gray-400 hover:text-brand-primary hover:border-brand-primary/50 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                <Plus className="w-4 h-4" /> Add New Project
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#111] border border-white/5 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg">System Status</h3>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Hosting Storage</span>
                  <span className="font-mono">45%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-primary w-[45%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Bandwidth (This Month)</span>
                  <span className="font-mono">72%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[72%]" />
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/5 mt-4 grid grid-cols-2 gap-4">
                <button className="py-3 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-black rounded-xl text-sm font-medium transition-all">
                  Run SEO Audit
                </button>
                <button className="py-3 border border-white/10 hover:bg-white/10 rounded-xl text-sm font-medium transition-all">
                  Clear Cache
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

    </div>
  );
}
