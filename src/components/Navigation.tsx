import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NavLink } from './NavLink';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const [sectionProgress, setSectionProgress] = useState<Record<string, number>>({});

  const navLinks = [
    { id: 'intro', label: 'Intro' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'work', label: 'Work' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'skills', label: 'Skills' },
    { id: 'statistics', label: 'Stats' },
    { id: 'certifications', label: 'Certs' },
    { id: 'awards', label: 'Awards' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section and progress based on scroll position
      const sections = navLinks.map(link => link.id);
      const progress: Record<string, number> = {};
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          // Calculate progress through section
          if (rect.top < windowHeight && rect.bottom > 0) {
            const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
            const totalHeight = rect.height;
            progress[section] = Math.min(Math.max((visibleHeight / totalHeight) * 100, 0), 100);
            
            if (rect.top <= 100 && rect.bottom >= 100) {
              setActiveSection(section);
            }
          }
        }
      }
      setSectionProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold gradient-text cursor-pointer"
              onClick={() => scrollToSection('intro')}
            >
              AM
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link, index) => {
                const progress = sectionProgress[link.id] || 0;
                const isActive = activeSection === link.id;
                
                return (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => scrollToSection(link.id)}
                    className="flex items-center gap-2 group relative glass-hover-subtle"
                  >
                    {/* Circular Progress Indicator */}
                    <div className="relative w-10 h-10">
                      <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                        {/* Background circle */}
                        <circle
                          cx="18"
                          cy="18"
                          r="16"
                          fill="none"
                          className="stroke-muted"
                          strokeWidth="2"
                        />
                        {/* Progress circle */}
                        <motion.circle
                          cx="18"
                          cy="18"
                          r="16"
                          fill="none"
                          className={isActive ? "stroke-primary" : "stroke-accent"}
                          strokeWidth="2"
                          strokeDasharray={`${progress} 100`}
                          initial={{ strokeDasharray: "0 100" }}
                          animate={{ strokeDasharray: `${progress} 100` }}
                          transition={{ duration: 0.3 }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className={`text-xs font-bold ${isActive ? 'text-primary' : 'text-foreground/70 group-hover:text-foreground'}`}>
                          {link.label.charAt(0)}
                        </span>
                      </div>
                    </div>
                    
                    {/* Label */}
                    <span className={`text-sm font-medium transition-colors ${
                      isActive ? 'text-primary' : 'text-foreground/70 group-hover:text-foreground'
                    }`}>
                      {link.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden glass p-2 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          className="fixed inset-0 z-40 md:hidden glass"
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-2xl font-medium transition-colors ${
                  activeSection === link.id ? 'text-primary' : 'text-foreground/70'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Navigation;
