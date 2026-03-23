import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Instagram, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- COMPONENTS ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (id: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Our Team', id: 'team' },
    { 
      label: 'More', 
      id: 'more',
      dropdown: [
        { label: 'FAQs', id: 'faqs' },
        { label: 'Resources', id: 'resources' },
        { label: 'Sample', id: 'sample' }
      ]
    },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-zinc-200/50 shadow-[0_4px_24px_rgba(0,0,0,0.02)] py-3' : 'bg-transparent border-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          
          {/* Brand Logos */}
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-black text-white font-bold tracking-tighter text-xl shadow-lg">
              AV
            </div>
            <span className={`font-semibold tracking-tight text-lg ${isScrolled ? 'text-zinc-900' : 'text-zinc-900'}`}>Avishkar 2K26</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.id} className="relative group px-1">
                {item.dropdown ? (
                  <button 
                    className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isScrolled ? 'text-zinc-600 hover:text-black hover:bg-zinc-100' : 'text-zinc-600 hover:text-black hover:bg-zinc-100/50'}`}
                    onMouseEnter={() => setActiveDropdown(true)}
                    onMouseLeave={() => setActiveDropdown(false)}
                  >
                    {item.label} <ChevronDown className="ml-1 h-3.5 w-3.5 opacity-70" />
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
                      ${activeTab === item.id 
                        ? 'bg-black text-white shadow-md' 
                        : isScrolled ? 'text-zinc-600 hover:text-black hover:bg-zinc-100' : 'text-zinc-600 hover:text-black hover:bg-zinc-100/50'
                      }`}
                  >
                    {item.label}
                  </button>
                )}

                {/* Dropdown */}
                {item.dropdown && activeDropdown && (
                  <div 
                    className="absolute top-full left-0 pt-2 w-48"
                    onMouseEnter={() => setActiveDropdown(true)}
                    onMouseLeave={() => setActiveDropdown(false)}
                  >
                    <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-zinc-100 overflow-hidden p-1.5 transform origin-top-left transition-all">
                      {item.dropdown.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => {
                            setActiveTab(sub.id);
                            setActiveDropdown(false);
                          }}
                          className="block w-full text-left px-4 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-50 hover:text-black rounded-xl transition-colors"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-900 p-2 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-zinc-200 shadow-2xl md:hidden overflow-hidden"
          >
            <div className="px-6 py-6 space-y-2">
              {navItems.map((item) => (
                <div key={item.id}>
                  {item.dropdown ? (
                    <div className="space-y-1">
                      <div className="px-4 py-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">{item.label}</div>
                      {item.dropdown.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => { setActiveTab(sub.id); setIsOpen(false); }}
                          className="block w-full text-left px-4 py-3 rounded-2xl text-base font-medium text-zinc-600 hover:bg-zinc-50 hover:text-black"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <button
                      onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                      className={`block w-full text-left px-4 py-3 rounded-2xl text-base font-medium transition-colors ${activeTab === item.id ? 'bg-black text-white' : 'text-zinc-600 hover:bg-zinc-50 hover:text-black'}`}
                    >
                      {item.label}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-lg text-[#86868B] tracking-wide"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-04-15T00:00:00');
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center justify-center min-w-[80px] md:min-w-[120px]">
      <span className="text-5xl md:text-7xl font-light tracking-tighter text-[#1D1D1F]">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-[#86868B] uppercase mt-2 md:mt-4">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex items-center justify-center gap-4 md:gap-12 py-12 md:py-20">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-4xl md:text-6xl font-light text-zinc-300 self-start mt-1 md:mt-2">:</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-4xl md:text-6xl font-light text-zinc-300 self-start mt-1 md:mt-2">:</span>
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <span className="text-4xl md:text-6xl font-light text-zinc-300 self-start mt-1 md:mt-2">:</span>
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "K. Sai Kiran",
      role: "Documentation",
      content: "An enriching experience that allowed me to showcase my research. The event's well-structured format and engaging sessions made it deeply insightful.",
      image: "https://picsum.photos/seed/user1/100/100"
    },
    {
      name: "Ruth G",
      role: "Documentation",
      content: "Intellectually enriching. It provided an excellent platform to present research, receive feedback, and interact with distinguished minds.",
      image: "https://picsum.photos/seed/user2/100/100"
    },
    {
      name: "Chiluka Deepa",
      role: "Poster Designing",
      content: "Avishkar provides a unique platform for students to showcase innovations. The feedback from judges was invaluable for my growth.",
      image: "https://picsum.photos/seed/user3/100/100"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-zinc-100 flex flex-col h-full hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-shadow duration-500"
        >
          <p className="text-[#1D1D1F] text-lg leading-relaxed flex-grow mb-8 font-medium">
            "{testimonial.content}"
          </p>
          <div className="flex items-center space-x-4">
            <img 
              src={testimonial.image} 
              alt={testimonial.name} 
              className="w-14 h-14 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <h4 className="font-bold text-[#1D1D1F]">{testimonial.name}</h4>
              <p className="text-sm text-[#86868B]">{testimonial.role}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const Footer = () => (
  <footer className="bg-[#F5F5F7] border-t border-zinc-200 py-12 md:py-16">
    <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-black text-white font-bold tracking-tighter text-2xl shadow-lg mb-6">
        AV
      </div>
      <p className="text-[#86868B] text-sm mb-6 max-w-md">
        Designed and Developed by Web Designing Team for Avishkar 2K26. Elevating technical presentation to an art form.
      </p>
      <a 
        href="https://instagram.com/avishkar.2k26" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center space-x-2 text-[#1D1D1F] hover:text-indigo-600 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-zinc-200"
      >
        <Instagram className="h-4 w-4" />
        <span className="font-medium text-sm">@avishkar.2k26</span>
      </a>
    </div>
  </footer>
);


// --- PAGES ---

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-20 px-6">
        {/* Soft Animated Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-indigo-500/10 rounded-full blur-[100px] opacity-70 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-purple-500/5 rounded-full blur-[100px] opacity-50 pointer-events-none" />
        
        <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-600 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-8 border border-zinc-200"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>IEEE VBIT SB Presents</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-[110px] font-bold tracking-tighter text-[#1D1D1F] leading-[1.05] mb-6"
          >
            Avishkar 2K26
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl md:text-2xl text-[#86868B] max-w-2xl font-normal leading-relaxed mb-12"
          >
            The premier technical paper presentation competition. Shape the future of innovation and articulate your vision to the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <button className="bg-black text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-zinc-800 hover:scale-105 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-2 w-full sm:w-auto justify-center">
              Register Now <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-full text-lg font-medium hover:bg-zinc-50 transition-all duration-300 w-full sm:w-auto justify-center">
              Learn More
            </button>
          </motion.div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="bg-[#F5F5F7] border-y border-zinc-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <Countdown />
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24 items-start">
          <div className="md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
              A platform <br />for the bold.
            </h2>
          </div>
          <div className="md:w-2/3">
            <p className="text-xl md:text-2xl text-[#86868B] leading-relaxed font-light">
              <strong className="text-[#1D1D1F] font-medium">Avishkar</strong> significantly contributes to the experience of first-year students by offering a platform where they can present their innovative ideas and improve communication abilities through technical presentations. Awarded the esteemed <span className="text-[#1D1D1F] font-medium">'Darrel Chong Gold Student Activity Award'</span> for its legacy of excellence.
            </p>
            <button className="mt-8 text-indigo-600 font-medium hover:text-indigo-700 flex items-center gap-2 group transition-colors">
              Read the full story 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 md:py-32 px-6 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Moments of Brilliance" subtitle="A glimpse into the innovation from previous years." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-3xl overflow-hidden bg-zinc-200 aspect-[4/5] md:aspect-square relative group"
              >
                <img 
                  src={`https://picsum.photos/seed/gallery${i * 10}/800/1000`} 
                  alt="Gallery Preview" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Voices of Avishkar" subtitle="Hear from the minds that shaped previous editions." />
          <Testimonials />
        </div>
      </section>
    </div>
  );
};

// --- PLACEHOLDER PAGES (To keep routing intact) ---
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="min-h-[70vh] flex items-center justify-center bg-white px-6">
    <div className="text-center">
      <h1 className="text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4">{title}</h1>
      <p className="text-xl text-[#86868B]">This section maintains its original code/structure in your repo.</p>
    </div>
  </div>
);


// --- MAIN APP COMPONENT ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'about': return <PlaceholderPage title="About" />;
      case 'gallery': return <PlaceholderPage title="Gallery" />;
      case 'contact': return <PlaceholderPage title="Contact" />;
      case 'faqs': return <PlaceholderPage title="FAQs" />;
      case 'resources': return <PlaceholderPage title="Resources" />;
      case 'sample': return <PlaceholderPage title="Sample" />;
      case 'team': return <PlaceholderPage title="Our Team" />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-indigo-500/30 selection:text-indigo-900">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
}