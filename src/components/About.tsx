import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Code, Lightbulb, Download, FileText } from 'lucide-react';
import { Button } from './ui/button';

const About = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Brain,
      title: 'AI & ML Expertise',
      description:
        'Exploring artificial intelligence to enhance learning, creativity, and real-world problem-solving.',
    },
    {
      icon: Code,
      title: 'Full-Stack Development',
      description:
        'Building intelligent systems with modern web technologies and robust architectures.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Focus',
      description:
        'Merging analytical thinking with creative innovation to make technology feel human.',
    },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-7xl md:text-8xl font-bold mb-6 gradient-text">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            As an AI/ML enthusiast, I merge analytical thinking with creative
            innovation to build intelligent systems and digital experiences.
          </p>
        </motion.div>

        {/* Journey + Philosophy */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-10 rounded-3xl"
          >
            <h3 className="text-3xl font-bold mb-4 text-primary text-center">
              My Journey
            </h3>
            <p className="text-lg leading-relaxed mb-4">
              I’m a passionate and impact-driven developer dedicated to building intelligent systems that make technology truly useful.
              My expertise spans AI, Machine Learning, and full-stack innovation — transforming complex challenges into practical, scalable solutions.
              
            </p>
            <p className="text-lg leading-relaxed">
              I combine creativity with analytical thinking to design user-focused applications that educate, empower, and inspire.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass p-10 rounded-3xl"
          >
            <h3 className="text-3xl font-bold mb-4 text-accent text-center">
              Philosophy
            </h3>
            <p className="text-lg leading-relaxed mb-4 text-center italic">
              "Innovation starts with curiosity, empathy, and the pursuit of meaningful
              impact."
            </p>
            <p className="text-lg leading-relaxed">
              As an AI/ML student, I focus on building intelligent, accessible
              solutions that blend data-driven logic with thoughtful design — 
              empowering people and driving real progress. I'm deeply committed to 
              developing solutions that combine logic, design, and purpose to shape 
              the next generation of intelligent technologies.
            </p>
          </motion.div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="glass p-8 rounded-2xl hover:glow transition-all duration-300 group"
            >
              <feature.icon className="w-12 h-12 mb-4 text-primary group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Download Resume Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="glass p-10 rounded-3xl max-w-2xl mx-auto text-center relative overflow-hidden group"
        >
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-pulse" />

          {/* Resume icon + text */}
          <div className="relative z-10">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center"
            >
              <FileText className="w-10 h-10 text-background" />
            </motion.div>

            <h3 className="text-4xl font-bold mb-5 gradient-text">Download My Resume</h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Get a comprehensive overview of my skills, experience, and achievements
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/Resume.pdf" download="Akash_M_Resume.pdf">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-background font-semibold px-8 group/btn"
                >
                  <Download className="w-5 h-5 mr-2 group-hover/btn:animate-bounce" />
                  Download PDF
                </Button>
              </a>

              <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary/50 hover:border-primary hover:bg-primary/10 group/btn"
                >
                  <FileText className="w-5 h-5 mr-2 group-hover/btn:scale-110 transition-transform" />
                  View Online
                </Button>
              </a>
            </div>
            <div className="mt-8 flex items-center justify-center gap-8 text-sm text-muted-foreground">
  <div className="flex items-center gap-2">
    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
    <span>Last Updated: November 2025</span>
  </div>

  <div className="flex items-center gap-2">
    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
    <span>PDF – 1 Page</span>
  </div>
</div>

          </div>

          {/* Floating Background Effects */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-accent/10 to-transparent rounded-full blur-3xl animate-float"
            style={{ animationDelay: "5s" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
