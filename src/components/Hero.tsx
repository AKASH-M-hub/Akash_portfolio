import { motion, AnimatePresence } from 'framer-motion';
import Scene3D from './Scene3D';
import { Button } from './ui/button';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
// Use the public placeholder if no image is present in `src/assets`
const profilePlaceholder = '/placeholder.svg';
// import the video file that exists in `src/assets`
import introVideo from '@/assets/intro_ai.mp4';
import { useState, useEffect } from 'react';


const Hero = () => {
  const [activeButton, setActiveButton] = useState(0);
  // Video vertical position inside the circular mask. Increase to move video down.
  const VIDEO_OBJECT_POSITION = 'center 10%';
  
  const actionButtons = [
    { 
      label: 'Contact Me', 
      icon: Mail, 
      action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
      variant: 'default' as const
    },
    { 
      label: 'GitHub', 
      icon: Github, 
      action: () => window.open('https://github.com/AKASH-M-hub', '_blank'),
      variant: 'outline' as const
    },
    { 
      label: 'LinkedIn', 
      icon: Linkedin, 
      action: () => window.open('https://www.linkedin.com/in/akash-m-162414324/', '_blank'),
      variant: 'outline' as const
    },
    { 
      label: 'Email', 
      icon: Mail, 
      action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
      variant: 'outline' as const
    },
  ];
  

// Very first simple version — only letter-by-letter appear
const letterVariants = {
hidden: { opacity: 0, y: 20 },
visible: (i: number) => ({
opacity: 1,
y: 0,
transition: {
delay: i * 0.15,
duration: 0.5,
ease: "easeOut",
},
}),
};

  

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveButton((prev) => (prev + 1) % actionButtons.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, href: '#contact', label: 'Email' },
  ];
const name = "Akash  M";
  return (
    <section id="intro" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Scene3D />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background -z-5" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-2xl md:text-3xl text-muted-foreground mb-4"
              >
                Hi, I am
              </motion.p>
              <motion.h1
className="text-6xl md:text-8xl font-bold mb-6 text-foreground flex gap-2"
>
{name.split("").map((char, i) => (
<motion.span
key={i}
custom={i}
variants={letterVariants}
initial="hidden"
animate="visible"
className="inline-block"
>
{char === " " ? " " : char}
</motion.span>
))}
</motion.h1>


              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-xl md:text-2xl gradient-text font-semibold mb-6"
              >
                AI, ML Enthusiast
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              “A passionate and driven coder with a keen eye for detail, focused on crafting high-quality work and shaping dreamified, innovative projects in AI/ML and advanced web technologies.”
            
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex gap-4 items-center"
            >
              <div className="relative h-12 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeButton}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute"
                  >
                    {(() => {
                      const IconComponent = actionButtons[activeButton].icon;
                      return (
                        <Button
                          size="lg"
                          variant={actionButtons[activeButton].variant}
                          onClick={actionButtons[activeButton].action}
                          className={actionButtons[activeButton].variant === 'default' 
                            ? "gradient-bg hover:scale-105 transition-all duration-300 glass-hover flex items-center gap-2" 
                            : "glass hover:glow transition-all duration-300 glass-hover-subtle flex items-center gap-2"}
                        >
                          <IconComponent className="w-5 h-5" />
                          {actionButtons[activeButton].label}
                        </Button>
                      );
                    })()}
                  </motion.div>
                </AnimatePresence>
              </div>
              
              {/* Progress dots */}
              <div className="flex gap-2 ml-4">
                {actionButtons.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveButton(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeButton ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                    }`}
                    aria-label={`Go to ${actionButtons[index].label}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Mobile social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex lg:hidden gap-4"
            >
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="glass p-3 rounded-xl hover:glow transition-all duration-300 glass-hover-subtle"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5 text-primary" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Profile photo with blob */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            {/* Animated blob background */}
            <motion.div
              className="blob-shape w-72 h-72 md:w-96 md:h-96 absolute"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Profile image */}
            <motion.div
              className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <video
                src={introVideo}
                poster={profilePlaceholder}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
                // shift video content down so face centers inside circular mask
                style={{ objectPosition: VIDEO_OBJECT_POSITION }}
              />
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-20 h-20 rounded-full border-4 border-primary/30"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full bg-secondary/20 backdrop-blur-sm"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>

        {/* Scroll Down indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-sm text-muted-foreground">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5 text-primary" />
          </motion.div>
        </motion.div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
