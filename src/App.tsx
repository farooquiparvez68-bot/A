import { motion } from "motion/react";
import { 
  Instagram, 
  Facebook, 
  MessageCircle, 
  ArrowRight, 
  TrendingUp, 
  Target, 
  Zap, 
  Users, 
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Linkedin,
  Search,
  ArrowUpRight
} from "lucide-react";
import { useState, useEffect, FormEvent } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-brand-bg/80 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-accent rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(24,221,152,0.4)]">
            <span className="text-brand-bg text-2xl font-display-bold">S</span>
          </div>
          <div className="font-display-bold uppercase">
            <span className="text-lg tracking-tighter">Spectrum <span className="text-brand-accent">Media</span></span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#services" className="hover:text-brand-accent transition-colors">Services</a>
          <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
          <a href="#process" className="hover:text-brand-accent transition-colors">Process</a>
          <a href="#portfolio" className="hover:text-brand-accent transition-colors">Experience</a>
          <a href="#contact" className="btn-primary py-2 px-6 inline-block text-center cursor-pointer">Contact Us</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-brand-bg border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl"
        >
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#process" onClick={() => setIsMenuOpen(false)}>Process</a>
          <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Experience</a>
          <a href="#contact" className="btn-primary w-full text-center" onClick={() => setIsMenuOpen(false)}>Contact Us</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Abstract */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full -z-10 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-l from-brand-accent/20 to-transparent" />
        <svg viewBox="0 0 1000 1000" className="w-full h-full text-brand-accent/10">
          <path d="M0,500 C200,400 400,600 600,500 C800,400 1000,600 1000,500 L1000,1000 L0,1000 Z" fill="currentColor" />
          <path d="M0,600 C200,500 400,700 600,600 C800,500 1000,700 1000,600 L1000,1000 L0,1000 Z" fill="currentColor" opacity="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-sm font-bold mb-6 border border-brand-accent/20">
            #1 Digital Marketing Agency in Rajkot
          </span>
          <h1 className="text-5xl md:text-7xl font-heading leading-tight mb-6">
            Grow Your Business with <span className="text-brand-accent">Result-Driven</span> Marketing
          </h1>
          <p className="text-lg text-white/70 mb-8 max-w-lg">
            We help businesses generate quality leads, increase sales, and scale with smart strategies and high-converting creatives.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary flex items-center gap-2 cursor-pointer inline-flex">
              Get Free Consultation <ArrowRight size={18} />
            </a>
            <a href="tel:8200790124" className="btn-secondary cursor-pointer inline-flex items-center gap-2">
              <Phone size={18} /> Call Now
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 glass-card p-8 border-brand-accent/20">
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <TrendingUp className="text-brand-accent mb-2" />
                  <div className="text-2xl font-bold">1M+</div>
                  <div className="text-xs text-white/50">Views Generated</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <Target className="text-brand-accent mb-2" />
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-xs text-white/50">Leads Captured</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <Zap className="text-brand-accent mb-2" />
                  <div className="text-2xl font-bold">98%</div>
                  <div className="text-xs text-white/50">Client Satisfaction</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <Users className="text-brand-accent mb-2" />
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-xs text-white/50">Brands Scaled</div>
                </div>
             </div>
          </div>
          {/* Decorative Glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-accent/20 blur-[100px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-accent/10 blur-[80px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const items = [
    "Trusted by Businesses in Rajkot",
    "1M+ Views Generated",
    "High-Converting Ad Campaigns",
    "Proven Client Results"
  ];

  return (
    <div className="bg-white/5 border-y border-white/10 py-8 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-4 mx-12 text-white/60 font-medium uppercase tracking-widest text-xs">
            <CheckCircle2 size={16} className="text-brand-accent" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Social Media Marketing",
      description: "Grow your brand on Instagram and Facebook with engaging content and strategy.",
      icon: <Users className="text-brand-accent" />
    },
    {
      title: "Meta Ads",
      description: "High-converting lead generation and sales campaigns.",
      icon: <Target className="text-brand-accent" />
    },
    {
      title: "Content Creation",
      description: "Reels, creatives, and ad visuals designed to convert.",
      icon: <Zap className="text-brand-accent" />
    },
    {
      title: "Branding & Design",
      description: "Logos, identity, and professional brand visuals.",
      icon: <TrendingUp className="text-brand-accent" />
    },
    {
      title: "Website Development",
      description: "Modern, fast, and conversion-focused websites.",
      icon: <ArrowRight className="text-brand-accent" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Our <span className="text-brand-accent">Expertise</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">We provide end-to-end digital solutions to help your business stand out in the digital landscape.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12 }}
              className="glass-card p-8 hover:border-brand-accent/60 transition-all duration-500 group cursor-default"
            >
              <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-all duration-500 shadow-lg group-hover:shadow-brand-accent/20">
                <div className="text-brand-accent group-hover:text-brand-bg group-hover:scale-110 transition-all duration-500">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-accent transition-colors duration-300">{service.title}</h3>
              <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors duration-300">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const highlights = [
    "Custom Strategies",
    "Budget-Friendly Solutions",
    "Transparent Communication",
    "Result-Oriented Marketing"
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Unique Background Element */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-accent/5 blur-[120px] rounded-full -z-10" 
      />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden glass-card border-brand-accent/20 relative group">
            <img 
              src="https://picsum.photos/seed/marketing/800/800" 
              alt="Marketing Strategy" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Unique Floating Element */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-8 left-8 glass-card p-4 border-brand-accent/40 bg-brand-bg/90"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-accent/20 rounded-lg flex items-center justify-center">
                  <TrendingUp size={16} className="text-brand-accent" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Live Growth</div>
                  <div className="text-sm font-bold">+24% This Month</div>
                </div>
              </div>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ y: -5, scale: 1.05 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute -bottom-6 -right-6 glass-card p-6 border-brand-accent/30 bg-brand-bg/80 max-w-[250px] shadow-2xl cursor-default"
          >
            <div className="text-sm font-bold text-brand-accent uppercase tracking-wider mb-1">Performance</div>
            <div className="text-lg font-bold leading-tight">A Leading Performance Marketing Agency Focused on Real Results.</div>
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl mb-8">Who We <span className="text-brand-accent">Are</span></h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            Spectrum Media is a performance-driven digital marketing agency helping businesses grow online, generate leads, and convert attention into real sales with smart strategies and creative execution.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="flex items-center gap-3 text-white/80"
              >
                <CheckCircle2 size={20} className="text-brand-accent" />
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Understand Your Business", icon: <Search size={24} /> },
    { title: "Strategy Planning", icon: <Target size={24} /> },
    { title: "Creative Execution", icon: <Zap size={24} /> },
    { title: "Campaign Optimization", icon: <TrendingUp size={24} /> },
    { title: "Growth & Scaling", icon: <ArrowUpRight size={24} /> }
  ];

  return (
    <section id="process" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4 font-bold">Our <span className="text-brand-accent">Process</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">A data-driven approach to turning your vision into measurable growth.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10" />
          
          {steps.map((step, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group relative"
            >
              <div className="w-24 h-24 bg-brand-bg border border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:border-brand-accent group-hover:bg-brand-accent/5 transition-all duration-500 relative z-10 shadow-2xl">
                <div className="text-brand-accent group-hover:scale-110 transition-transform duration-500">
                  {step.icon}
                </div>
                {/* Step Number Badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-accent text-brand-bg rounded-lg flex items-center justify-center font-bold text-sm shadow-lg transform group-hover:rotate-12 transition-transform">
                  {i + 1}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-4 group-hover:text-brand-accent transition-colors duration-300 px-2 min-h-[3rem] flex items-center justify-center">
                {step.title}
              </h3>
              
              <div className="w-8 h-1 bg-brand-accent/20 rounded-full group-hover:w-16 group-hover:bg-brand-accent transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const items = [
    { title: "Interior Designers", category: "Growth Case Study", img: "https://picsum.photos/seed/interior/600/400" },
    { title: "Travel Agencies", category: "Growth Case Study", img: "https://picsum.photos/seed/travel/600/400" },
    { title: "Local Businesses", category: "Growth Case Study", img: "https://picsum.photos/seed/local/600/400" },
    { title: "Real Estate", category: "Growth Case Study", img: "https://picsum.photos/seed/realestate/600/400" }
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl mb-4">Proven <span className="text-brand-accent">Experience</span></h2>
            <p className="text-white/60">Helping brands scale with budget-friendly and effective marketing solutions across diverse industries.</p>
          </div>
          <a href="#contact" className="btn-secondary cursor-pointer flex items-center gap-2">
            View Case Studies <ArrowRight size={18} />
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl glass-card aspect-video"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 p-8">
                <span className="text-brand-accent text-sm font-bold uppercase tracking-widest mb-2 block">{item.category}</span>
                <h3 className="text-2xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-2xl md:text-4xl italic mb-12 leading-relaxed max-w-4xl mx-auto">
              "So much accurate and beautiful work done marketing is so much good and my product reach is fast and attracted so much customer for my visited and buy from my website made by safar spectrum"
            </p>
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-brand-accent/20 flex items-center justify-center mb-2">
                <Users size={32} className="text-brand-accent" />
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">Nayna Indrodia</div>
                <div className="text-brand-accent font-medium uppercase tracking-widest text-sm">N K CREATION</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-brand-accent rounded-[3rem] p-12 md:p-24 text-brand-bg text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-7xl font-heading font-bold mb-8">Ready to Scale Your Business?</h2>
            <p className="text-2xl mb-0 opacity-80 max-w-3xl mx-auto leading-relaxed">Let’s create a strategy that brings real results and takes your brand to the next level.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    console.log("Form submitted:", formData);
    alert("Thank you! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Get in <span className="text-brand-accent">Touch</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">Have a project in mind? Let's discuss how we can help your business grow.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-brand-accent" />
                </div>
                <div>
                  <div className="text-white/50 text-sm uppercase tracking-widest mb-1">Call Us</div>
                  <div className="text-xl font-bold">+91 82007 90124</div>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-brand-accent" />
                </div>
                <div>
                  <div className="text-white/50 text-sm uppercase tracking-widest mb-1">Email Us</div>
                  <div className="text-xl font-bold">safarspectrum11@gmail.com</div>
                </div>
              </div>

              <a 
                href="https://share.google/sh9FPDiYGv4GG7Scy" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-start gap-6 group cursor-pointer"
              >
                <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-brand-accent transition-colors duration-300">
                  <MapPin className="text-brand-accent group-hover:text-brand-bg transition-colors duration-300" />
                </div>
                <div>
                  <div className="text-white/50 text-sm uppercase tracking-widest mb-1">Visit Us</div>
                  <div className="text-xl font-bold leading-snug group-hover:text-brand-accent transition-colors">RK ICONIC, B-115, 150 Feet Ring Rd, Sheetal Park, Puneet Nagar, Bajrang Wadi, Rajkot, Gujarat 360007</div>
                </div>
              </a>
            </div>

            <div className="mt-12">
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-brand-accent">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/safarspectrum_media/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                  <Instagram size={24} />
                </a>
                <a href="https://www.facebook.com/safarspectrummedia/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                  <Facebook size={24} />
                </a>
                <a href="https://www.linkedin.com/company/safar-spectrum-media/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                  <Linkedin size={24} />
                </a>
                <a href="https://wa.me/918200790124" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                  <MessageCircle size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10 border-brand-accent/20"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Type your name here"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent outline-none transition-colors"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="Type your email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent outline-none transition-colors"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+91 00000 00000"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent outline-none transition-colors"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">Your Message</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Tell us about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent outline-none transition-colors resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-lg cursor-pointer">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Glow */}
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-accent/10 blur-[120px] rounded-full" />
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-bg pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-accent rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(24,221,152,0.4)]">
                <span className="text-brand-bg text-2xl font-display-bold">S</span>
              </div>
              <div className="font-display-bold uppercase">
              <span className="text-lg tracking-tighter">Spectrum <span className="text-brand-accent">Media</span></span>
            </div>
            </div>
            <p className="text-white/50 max-w-sm mb-8 leading-relaxed">
              Spectrum Media is a digital marketing agency focused on growth and performance. We turn attention into real sales.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/safarspectrum_media/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/safarspectrummedia/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                <Facebook size={20} />
              </a>
              <a href="https://www.linkedin.com/company/safar-spectrum-media/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                <Linkedin size={20} />
              </a>
              <a href="https://wa.me/918200790124" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-brand-accent">Contact Info</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-accent" />
                +91 82007 90124
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-accent" />
                safarspectrum11@gmail.com
              </li>
              <li className="flex items-start gap-3 group">
                <MapPin size={18} className="text-brand-accent mt-1 shrink-0 group-hover:scale-125 transition-transform" />
                <a 
                  href="https://share.google/sh9FPDiYGv4GG7Scy" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group-hover:text-brand-accent transition-colors"
                >
                  RK ICONIC, B-115, 150 Feet Ring Rd, Sheetal Park, Puneet Nagar, Bajrang Wadi, Rajkot, Gujarat 360007
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-brand-accent">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="hover:text-brand-accent transition-colors">Experience</a></li>
              <li><a href="#process" className="hover:text-brand-accent transition-colors">Our Process</a></li>
              <li><a href="#contact" className="hover:text-brand-accent transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-sm">
          <p>&copy; {new Date().getFullYear()} Spectrum Media. All rights reserved.</p>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-privacy'))}
            className="hover:text-brand-accent transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/918200790124" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl z-50 hover:scale-110 transition-transform"
    >
      <MessageCircle size={32} fill="currentColor" />
    </a>
  );
};

const PrivacyPolicy = ({ onClose }: { onClose: () => void }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-white py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onClose}
          className="flex items-center gap-2 text-brand-accent mb-12 hover:gap-4 transition-all cursor-pointer"
        >
          <ArrowRight className="rotate-180" size={20} /> Back to Home
        </button>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-8">Privacy Policy – <span className="text-brand-accent">Safar Spectrum Media</span></h1>
        
        <div className="prose prose-invert max-w-none space-y-8 text-white/70 leading-relaxed">
          <p>
            At Safar Spectrum Media, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or use our services.
          </p>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
            <p>We may collect the following information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name, phone number, and email address</li>
              <li>Business details (if provided)</li>
              <li>Information submitted through contact forms or lead forms</li>
              <li>Website usage data (via cookies and analytics tools)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Respond to your inquiries and provide services</li>
              <li>Improve our website and marketing strategies</li>
              <li>Run advertising campaigns (Meta Ads, Google Ads)</li>
              <li>Share updates, offers, or relevant business communication</li>
            </ul>
            <p className="mt-4 font-bold text-brand-accent">We do not sell or rent your personal information to third parties.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Cookies & Tracking</h2>
            <p>
              Our website may use cookies and tracking tools (such as Meta Pixel or Google Analytics) to understand user behavior and improve performance. You can disable cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Data Protection</h2>
            <p>
              We take reasonable steps to protect your personal information from unauthorized access, misuse, or disclosure. However, no online platform can guarantee complete security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Third-Party Services</h2>
            <p>
              We may use trusted third-party platforms (like Meta, Google, or website hosting providers) to operate our services. These platforms may collect data as per their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request access to your data</li>
              <li>Ask for correction or deletion of your information</li>
              <li>Opt out of marketing communications anytime</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page.
            </p>
          </section>

          <section className="pt-8 border-t border-white/10">
            <h2 className="text-2xl font-bold text-white mb-4">8. Contact Us</h2>
            <p>If you have any questions regarding this Privacy Policy, you can contact us:</p>
            <div className="mt-4 space-y-2">
              <p className="font-bold text-brand-accent">Safar Spectrum Media</p>
              <p>Rajkot, Gujarat</p>
              <p>📞 8200790124</p>
              <p>📧 safarspectrum11@gmail.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    const handleOpenPrivacy = () => setShowPrivacy(true);
    window.addEventListener('open-privacy', handleOpenPrivacy);
    return () => window.removeEventListener('open-privacy', handleOpenPrivacy);
  }, []);

  if (showPrivacy) {
    return <PrivacyPolicy onClose={() => setShowPrivacy(false)} />;
  }

  return (
    <div className="bg-brand-bg min-h-screen selection:bg-brand-accent selection:text-brand-bg">
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <About />
      <Process />
      <Portfolio />
      <Testimonials />
      <Contact />
      <CTA />
      <Footer />
      <WhatsAppButton />
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
