/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X, 
  ChefHat, 
  Leaf, 
  Hammer, 
  ArrowRight,
  Instagram,
  Facebook,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Wrench,
  CheckCircle2,
  Send,
  Zap,
  Star,
  Award,
  ShieldCheck,
  Users,
  Layout,
  Layers,
  Sparkles,
  Maximize
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import emailjs from '@emailjs/browser';
import { ASSETS } from "./constants/assets";

// --- Components ---

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <>
      <nav className="fixed top-4 left-4 right-4 z-50 glass-card rounded-2xl">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">AZ</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-neutral-900 leading-none">AZA</span>
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mt-1 text-nowrap">Kitchen and Bedroom</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                  location.pathname === link.path ? "text-neutral-900" : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact"
              className="bg-neutral-900 text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-neutral-800 transition-all shadow-xl active:scale-95"
            >
              Get a Quote
            </Link>
          </div>

          <button className="md:hidden p-2 text-neutral-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-4 z-40 glass-card rounded-3xl pt-32 px-8 md:hidden"
          >
            <div className="flex flex-col gap-8 text-2xl font-bold text-neutral-900">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="bg-neutral-900 text-white py-5 rounded-2xl w-full mt-4 text-center text-lg font-bold"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="py-20 px-6">
    <div className="max-w-7xl mx-auto border-t border-neutral-200 pt-20 flex flex-col md:flex-row justify-between items-center gap-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold text-lg leading-none">AZ</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-neutral-900 leading-none uppercase">AZA</span>
          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Kitchen and Bedroom</span>
        </div>
      </div>

      <div className="flex gap-10 text-[10px] uppercase tracking-widest font-black text-neutral-400 text-center md:text-left">
        <p>© 2026 AZA Kitchen and Bedroom Wardrobes - Birmingham, UK</p>
      </div>

      <div className="flex gap-6">
        <a href="https://www.instagram.com/abuzaid_2222/reels/" target="_blank" rel="noreferrer" className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-all shadow-sm">
          <Instagram className="w-5 h-5" />
        </a>
        <a href="#" className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-all shadow-sm">
          <Facebook className="w-5 h-5" />
        </a>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const Home = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    {/* Hero */}
    <section className="relative pt-36 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <div className="glass-card inline-flex items-center gap-2 px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.3em] font-black mb-8 text-neutral-800 shadow-sm">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            Birmingham's Kitchen and Bedroom Specialists
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-black leading-[1.05] text-neutral-900 mb-8 tracking-tighter">
            Bespoke <span className="text-neutral-500 italic">Craftsmanship</span> for Your Home.
          </h1>
          <p className="text-neutral-600 mb-12 leading-relaxed text-xl md:text-2xl font-medium max-w-2xl italic">
            "Transforming living spaces with high-end, custom-fitted kitchens and bedroom wardrobes that blend functional excellence with breathtaking Birmingham design."
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/portfolio" className="bg-neutral-900 text-white px-10 py-5 rounded-2xl shadow-2xl font-black text-lg hover:bg-neutral-800 transition-all flex items-center gap-3">
              Explore Work <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="glass-card text-neutral-900 px-10 py-5 rounded-2xl font-black text-lg border border-white/40 hover:bg-white/40 transition-all shadow-lg">
              Book Appointment
            </Link>
          </div>
        </div>
        <div className="md:col-span-5 relative">
          <div className="glass-card rounded-[40px] overflow-hidden p-3 border-white/80 shadow-2xl">
            <img src={ASSETS.HERO_IMAGE} className="w-full h-[500px] object-cover rounded-[30px]" alt="Luxury Kitchen" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>

    {/* Section: Modern Cabinetry Collection (NEW) */}
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="text-[10px] uppercase tracking-[0.4em] font-black text-neutral-400 mb-4">The Collection</div>
          <h2 className="text-4xl md:text-7xl font-serif font-black text-neutral-900 mb-8 leading-tight">Modern <span className="italic text-neutral-500">Cabinetry</span></h2>
          <p className="text-neutral-600 text-xl leading-relaxed max-w-3xl mx-auto italic">
            Transform your kitchen with our curated collection of contemporary cabinets, designed for sleek functionality and sophisticated style.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ASSETS.PORTFOLIO.map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }}
              className="glass-card p-10 rounded-[40px] border-white/30"
            >
              <div className="w-12 h-12 bg-neutral-900 text-white rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-black text-neutral-900 uppercase mb-4 tracking-tight">{item.title}</h4>
              <p className="text-neutral-500 italic text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Section: Crafting perfection */}
    <section className="py-24 px-6 bg-white/10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1">
          <div className="grid grid-cols-2 gap-4">
             <img src={ASSETS.ABOUT_CRAFTSMANSHIP_1} className="w-full h-64 object-cover rounded-[32px] glass-card p-1" alt="Craftsmanship" referrerPolicy="no-referrer" />
             <img src={ASSETS.ABOUT_CRAFTSMANSHIP_2} className="w-full h-64 object-cover rounded-[32px] glass-card p-1 mt-8" alt="Details" referrerPolicy="no-referrer" />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-400 mb-6">Our Philosophy</div>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-neutral-900 mb-8 leading-tight">Masterful <span className="italic text-neutral-500">Installation</span> that Lasts.</h2>
          <p className="text-neutral-600 text-xl leading-relaxed mb-8 italic">
            Based in the heart of Birmingham, AZA Kitchen and Bedroom Wardrobes has built a reputation for zero-compromise quality. We understand that your home is your sanctuary, and every install should reflect that.
          </p>
          <ul className="space-y-4">
            {["Premium Sourced Materials", "Expert Birmingham Installers", "Bespoke Design Consultancy", "10-Year Craftsmanship Warranty"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-bold text-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-green-500" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Quick Feature Grid */}
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
        {[
          { icon: <ShieldCheck />, title: "Fully Insured", desc: "Complete peace of mind for every installation." },
          { icon: <Star />, title: "Premium Quality", desc: "Only the finest hardware and finishes." },
          { icon: <Clock />, title: "On-Time Service", desc: "We respect your schedule and deadlines." },
          { icon: <Users />, title: "Local Team", desc: "Dedicated Birmingham-based fitters." }
        ].map((f, i) => (
          <div key={i} className="glass-card p-10 rounded-[32px] text-center border-white/30 hover:scale-105 transition-transform">
            <div className="w-14 h-14 bg-neutral-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              {React.cloneElement(f.icon as React.ReactElement, { className: "w-7 h-7" })}
            </div>
            <h4 className="text-lg font-black text-neutral-900 uppercase mb-3">{f.title}</h4>
            <p className="text-neutral-500 italic text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Video Teaser */}
    <section className="py-24 px-6">
       <div className="max-w-7xl mx-auto glass-card rounded-[50px] p-4 border-white shadow-2xl relative overflow-hidden group h-[400px] md:h-[600px]">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover rounded-[40px] grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000">
            <source src={ASSETS.CTA_VIDEO} type="video/mp4" />
          </video>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 bg-neutral-900/20 group-hover:bg-neutral-900/10 transition-colors">
            <h2 className="text-4xl md:text-7xl font-serif font-black text-white mb-6 drop-shadow-2xl">Bespoke <span className="italic opacity-80">Living</span></h2>
            <Link to="/contact" className="bg-white text-neutral-900 px-10 py-5 rounded-2xl font-black text-xl hover:scale-110 transition-transform shadow-2xl">Start Your Journey</Link>
          </div>
       </div>
    </section>
  </motion.div>
);

const About = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 1, y: 20 }} className="pt-40 px-6 max-w-7xl mx-auto pb-24">
    <div className="text-center mb-20">
      <h1 className="text-5xl md:text-8xl font-serif font-black text-neutral-900 mb-8 leading-none">The <span className="italic text-neutral-500">AZA Way.</span></h1>
      <p className="text-neutral-500 text-xl md:text-2xl italic font-medium max-w-3xl mx-auto">"Defining the standard for high-end cabinetry and wardrobe solutions across Birmingham and the Midlands."</p>
    </div>

    <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
      <div className="relative">
        <div className="glass-card rounded-[40px] p-3 shadow-2xl border-white overflow-hidden">
          <img src={ASSETS.ABOUT_KITCHEN_WORK} className="w-full h-[600px] object-cover rounded-[30px]" alt="Working on kitchen" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute -bottom-10 -right-10 bg-neutral-900 p-8 rounded-[32px] text-white hidden md:block">
           <Award className="w-10 h-10 mb-4 text-neutral-500" />
           <p className="text-2xl font-black">Certified</p>
           <p className="text-sm opacity-60">Installation Pros</p>
        </div>
      </div>
      <div>
        <h2 className="text-3xl md:text-5xl font-serif font-black text-neutral-900 mb-8">Our <span className="italic text-neutral-500">Story</span></h2>
        <div className="space-y-6 text-lg text-neutral-600 leading-relaxed italic">
          <p>AZA Kitchen and Bedroom Wardrobes was founded on a simple principle: high-end design should be matched with flawless execution. We noticed a gap in the market for installers who truly cared about the final millimeter.</p>
          <p>Today, our team of dedicated carpenters and designers work from our Birmingham hub, bringing luxury storage and culinary spaces to life. We specialize in both large-scale kitchen transformations and precision bedroom wardrobe systems.</p>
          <p>Every project we undertake is a testament to our dedication to the craft. We don't just deliver furniture; we deliver the infrastructure of your home life.</p>
        </div>
      </div>
    </div>
  </motion.div>
);

const Portfolio = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-40 px-6 max-w-7xl mx-auto pb-24">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 px-4">
      <div>
        <div className="text-[10px] uppercase tracking-[0.4em] font-black text-neutral-400 mb-4">Gallery Showcase</div>
        <h1 className="text-5xl md:text-8xl font-serif font-black text-neutral-900 leading-none">Our <span className="italic text-neutral-500">Masterpieces</span></h1>
      </div>
      <p className="text-neutral-500 text-xl font-medium italic max-w-sm">A curated selection of our finest kitchen and bedroom projects across the UK.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {ASSETS.PORTFOLIO.map((k, idx) => (
        <motion.div
          key={k.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="group"
        >
          <div className="glass-card rounded-[48px] p-5 h-full relative overflow-hidden flex flex-col border-white/40 shadow-xl transition-all duration-500 hover:shadow-2xl">
            <div className="relative aspect-[4/5] rounded-[36px] overflow-hidden mb-8">
              <img 
                src={k.image} 
                alt={k.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale-[0.1] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            <div className="px-5 pb-6">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-2">{k.subtitle}</p>
              <h3 className="text-3xl font-serif font-black text-neutral-900 mb-4">{k.title}</h3>
              <p className="text-neutral-500 text-sm italic font-medium leading-relaxed">{k.description}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const Contact = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setFormStatus('sending');
    emailjs.sendForm('', '', formRef.current, '')
      .then(() => {
        setFormStatus('success');
        formRef.current?.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      }, (error) => {
        console.error('EmailJS Error:', error);
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-40 px-6 max-w-7xl mx-auto pb-24">
      <div className="glass-card rounded-[50px] overflow-hidden grid lg:grid-cols-12 border-white/40 shadow-2xl">
        <div className="lg:col-span-5 bg-neutral-900 p-12 md:p-20 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-4xl md:text-7xl font-serif font-black mb-8 leading-none">Let's <span className="italic text-neutral-500">Connect.</span></h2>
            <p className="text-neutral-400 text-xl font-medium italic mb-16 leading-relaxed">
              "We're based in Birmingham and serve clients across the Midlands. Reach out for a consultation."
            </p>
            
            <div className="flex flex-col gap-10">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-neutral-900 transition-all">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-black text-neutral-500 mb-1">Birmingham Studio</p>
                  <p className="text-lg font-bold">Birmingham Design Hub, B1 2JP, UK</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-neutral-900 transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-black text-neutral-500 mb-1">Direct Contact</p>
                  <p className="text-lg font-bold">+44 7727 370467</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-neutral-900 transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-black text-neutral-500 mb-1">Email</p>
                  <p className="text-lg font-bold">Info@azakitchens.uk</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex gap-6">
            <a href="https://www.instagram.com/abuzaid_2222/reels/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white hover:text-neutral-900 transition-all shadow-lg">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white hover:text-neutral-900 transition-all shadow-lg">
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 p-12 md:p-24 bg-white/60 relative backdrop-blur-3xl">
          <form ref={formRef} onSubmit={sendEmail} className="relative z-10 flex flex-col gap-10">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-neutral-400 px-1">Full Name</label>
                <input 
                  type="text" 
                  name="user_name"
                  required
                  placeholder="John Doe"
                  className="bg-white border border-neutral-100 rounded-3xl p-6 focus:outline-none focus:ring-4 focus:ring-neutral-900/5 transition-all text-neutral-900 font-bold shadow-sm"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-neutral-400 px-1">Email</label>
                <input 
                  type="email" 
                  name="user_email"
                  required
                  placeholder="john@example.com"
                  className="bg-white border border-neutral-100 rounded-3xl p-6 focus:outline-none focus:ring-4 focus:ring-neutral-900/5 transition-all text-neutral-900 font-bold shadow-sm"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-neutral-400 px-1">Project Details</label>
              <textarea 
                name="message"
                rows={6}
                required
                placeholder="Tell us about your kitchen or bedroom wardrobe needs..."
                className="bg-white border border-neutral-100 rounded-3xl p-6 focus:outline-none focus:ring-4 focus:ring-neutral-900/5 transition-all text-neutral-900 font-bold resize-none shadow-sm"
              ></textarea>
            </div>

            <button 
              disabled={formStatus === 'sending'}
              className="bg-neutral-900 text-white rounded-[32px] p-8 font-black text-2xl shadow-2xl flex items-center justify-center gap-3 hover:bg-neutral-800 transition-all active:scale-95 disabled:opacity-50"
            >
              {formStatus === 'idle' && <><Send className="w-8 h-8" /> Send Message</>}
              {formStatus === 'sending' && "Processing..."}
              {formStatus === 'success' && <><CheckCircle2 className="w-8 h-8" /> Message Sent!</>}
              {formStatus === 'error' && "Error! Please retry."}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

// --- App Root ---

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen selection:bg-neutral-900 selection:text-white font-sans overflow-x-hidden">
        {/* Mesh Background */}
        <div className="mesh-bg" />
        
        <ScrollToTop />
        <Navbar />

        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}



