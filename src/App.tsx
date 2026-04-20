/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  PenLine, 
  Menu, 
  X, 
  GraduationCap, 
  Users, 
  Trophy, 
  Calendar,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  ShieldCheck,
  Droplets,
  Zap,
  Bus
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Shared Components ---

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-4 ${className}`}>
    <div className="relative flex items-center justify-center w-20 h-20 rounded-xl bg-school-blue text-white shadow-lg">
      <BookOpen className="absolute w-12 h-12" />
      <PenLine className="absolute w-7 h-7 translate-x-6 -translate-y-6 text-school-gold" />
    </div>
    <div className="flex flex-col">
      <span className="text-4xl font-bold tracking-tight text-school-blue leading-tight font-serif uppercase">
        Karen
      </span>
      <span className="text-xl uppercase tracking-[0.2em] font-medium text-red-600 -mt-1">
        Schools
      </span>
    </div>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#' },
    { name: 'Admissions', href: '#' },
    { name: 'Academics', href: '#' },
    { name: 'Campus Life', href: '#' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Logo />

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-700 hover:text-school-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-school-blue text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-900 transition-all shadow-md active:scale-95">
            Apply Now
          </button>
        </div>

        <button 
          className="md:hidden p-2 text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium text-gray-800"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-school-blue text-white px-6 py-3 rounded-xl text-center font-semibold">
                Apply Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center pt-20 overflow-hidden bg-[#966919]">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-school-blue/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3d2b1f 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-school-blue/10 text-school-blue text-xs font-bold uppercase tracking-widest mb-6 border border-school-blue/20">
              Empowering Future Leaders
            </span>
            <h1 className="text-[3.5rem] md:text-[6.5rem] font-serif font-bold text-white leading-[1] mb-8">
              Primary & <br />
              <span className="text-school-blue italic">Nursery Section.</span>
            </h1>
            <p className="text-lg text-white/90 mb-10 leading-relaxed max-w-lg font-medium">
              Welcome to Karen Schools. We provide a nurturing environment for our Primary and Nursery students, combining traditional values with modern innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-school-blue text-white rounded-xl font-bold text-lg hover:brightness-110 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                Discover More <ChevronRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white/10 border border-white/30 text-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center">
                Virtual Tour
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-10 opacity-60">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-school-blue" />
          <span className="text-xs font-bold tracking-widest uppercase text-white">Tradition</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-school-blue" />
          <span className="text-xs font-bold tracking-widest uppercase text-white">Community</span>
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-school-blue" />
          <span className="text-xs font-bold tracking-widest uppercase text-white">Excellence</span>
        </div>
      </div>
    </section>
  );
};

const Facilities = () => {
  const facilities = [
    { 
      id: 1, 
      name: 'Clean Water', 
      icon: <Droplets className="w-8 h-8" />, 
      desc: 'Purified drinking water and consistent supply for all school needs.'
    },
    { 
      id: 2, 
      name: 'Standby Generator', 
      icon: <Zap className="w-8 h-8" />, 
      desc: 'Uninterrupted power supply ensuring learning never stops.'
    },
    { 
      id: 3, 
      name: 'School Vans', 
      icon: <Bus className="w-8 h-8" />, 
      desc: 'Safe and comfortable transport for our students across the region.'
    },
    { 
      id: 4, 
      name: 'Round-the-clock Security', 
      icon: <ShieldCheck className="w-8 h-8" />, 
      desc: 'A safe environment with 24/7 surveillance and professional guards.'
    },
  ];

  return (
    <section id="facilities" className="py-24 bg-[#966919]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-white/80 font-bold uppercase tracking-[0.2em] text-xs mb-4 inline-block">Campus Comfort & Safety</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Essential Facilities</h2>
          <p className="text-white/70 max-w-xl mx-auto italic">High standards for a better learning experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all border border-white/20 flex flex-col gap-6 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#966919] transition-colors duration-300">
                {item.icon}
              </div>
              <div>
                <h4 className="text-xl font-serif font-bold text-white mb-3">{item.name}</h4>
                <p className="text-white/80 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SportsGallery = () => {
  const sports = [
    { id: 1, name: 'Swimming', desc: 'Professional coaching in our Olympic-sized pool.', url: 'https://picsum.photos/seed/karen-swim/1200/800' },
    { id: 2, name: 'Football', desc: 'Full-sized pitches for training and tournaments.', url: 'https://picsum.photos/seed/karen-football/800/600' },
    { id: 3, name: 'Volleyball', desc: 'Strategic play and teamwork on dedicated courts.', url: 'https://picsum.photos/seed/karen-volleyball/800/600' },
    { id: 4, name: 'Basketball', desc: 'Modern arena for high-energy competition.', url: 'https://picsum.photos/seed/karen-basketball/800/600' },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-school-blue font-bold uppercase tracking-widest text-xs mb-4 inline-block">Athletic Excellence</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-school-blue mb-4">Sports & Games</h2>
          <p className="text-gray-600 max-w-xl italic">Empowering students through teamwork, discipline, and physical resilience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sports.map((sport, i) => (
            <motion.div
              key={sport.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[40px] group h-[450px] shadow-sm border border-gray-100"
            >
              <img 
                src={sport.url} 
                alt={sport.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-10">
                <h4 className="text-white text-3xl font-serif font-bold mb-2">{sport.name}</h4>
                <p className="text-white/80 text-sm max-w-xs leading-relaxed">{sport.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-red-600 text-white pt-24 pb-12 border-t border-red-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
             <div className="flex items-center gap-2 mb-8">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white text-red-600 shadow-lg">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold tracking-tight text-white leading-tight font-serif uppercase">
                    Karen
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-red-200 -mt-1">
                    Schools
                  </span>
                </div>
              </div>
            <p className="text-red-100 text-sm leading-relaxed mb-8">
              Dedicated to excellence in education, shaping the global leaders of tomorrow through holistic development and academic rigor.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-red-600 transition-all text-white">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-red-600 transition-all text-white">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-red-600 transition-all text-white">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-8 uppercase tracking-widest text-white">Sports & Games</h4>
            <ul className="flex flex-col gap-4 text-sm text-red-100">
              <li><a href="#" className="hover:text-white transition-colors">Swimming</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Football</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Volleyball</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Basketball</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-8 uppercase tracking-widest text-white">Admissions</h4>
            <ul className="flex flex-col gap-4 text-sm text-red-100">
              <li><a href="#" className="hover:text-white transition-colors">Enrollment Process</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Scholarships</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tuition & Fees</a></li>
              <li><a href="#" className="hover:text-white transition-colors">International Students</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Visit Campus</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-8 uppercase tracking-widest text-white">Contact Us</h4>
            <ul className="flex flex-col gap-6 text-sm text-red-100">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-white" />
                <span>Mirimu zone, Ndejje ward,<br />Ndejje division, Wakiso district</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 shrink-0 text-white" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 shrink-0 text-white" />
                <span>info@karenschools.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-red-500 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-red-200 font-medium uppercase tracking-widest">
          <p>© 2026 Karen Schools. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-school-gold selection:text-black">
      <Navbar />
      <Hero />
      
      {/* Philosophy Section */}
      <section className="py-24 overflow-hidden bg-rose-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black/10 rounded-full blur-3xl" />
              <img 
                src="https://picsum.photos/seed/student-learning/800/1000" 
                alt="Student Learning" 
                className="rounded-[40px] shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-white font-bold uppercase tracking-widest text-xs mb-4 inline-block">Our Philosophy</span>
              <h2 className="text-5xl font-serif font-bold text-white mb-8 leading-tight">Nurturing Minds, <br />Building Character.</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center shrink-0">
                    <GraduationCap className="text-rose-600 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg mb-2 text-white">Academic Rigor</h4>
                    <p className="text-rose-50 text-sm leading-relaxed">Our curriculum is designed to challenge students and foster a deep love for lifelong learning across all disciplines.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center shrink-0">
                    <Users className="text-rose-600 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg mb-2 text-white">Holistic Growth</h4>
                    <p className="text-rose-50 text-sm leading-relaxed">We believe in developing the whole child—emotionally, socially, and physically—through diverse extracurricular opportunities.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center shrink-0">
                    <Trophy className="text-rose-600 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg mb-2 text-white">Future Preparedness</h4>
                    <p className="text-rose-50 text-sm leading-relaxed">Equipping students with 21st-century skills like critical thinking, digital literacy, and adaptive leadership.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SportsGallery />
      <Facilities />

      <Footer />
    </div>
  );
}
