import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Work from '@/components/Work';
import Expertise from '@/components/Expertise';
import Skills from '@/components/Skills';
import Statistics from '@/components/Statistics';
import Certifications from '@/components/Certifications';
import Awards from '@/components/Awards';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';

const Index = () => {
  return (
    <div className="relative">
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Work />
      <Expertise />
      <Skills />
      <Statistics />
      <Certifications />
      <Awards />
      <Testimonials />
      <Contact />
      
      {/* Background gradient effects */}
      <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};

export default Index;
