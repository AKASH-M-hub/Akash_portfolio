import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Code2, Trophy, Users, GitBranch, Zap, Target } from 'lucide-react';

const Statistics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: Code2,
      value: 10,
      label: "Projects Completed",
      suffix: "+"
    },
    {
      icon: Trophy,
      value: 2,
      label: "Awards & Honors",
      suffix: "+"
    },
    {
      icon: GitBranch,
      value: 30000,
      label: "Lines of Code",
      suffix: "+"
    },
    {
      icon: Users,
      value: 10,
      label: "Collaborations",
      suffix: "+"
    },
    {
      icon: Zap,
      value: 90,
      label: "Client Satisfaction",
      suffix: "%"
    },
    {
      icon: Target,
      value: 15,
      label: "Certifications",
      suffix: "+"
    }
  ];

  const Counter = ({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isInView) return;

      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }, [isInView, end, duration]);

    return (
      <span className="text-5xl md:text-6xl font-bold gradient-text">
        {count.toLocaleString()}{suffix}
      </span>
    );
  };

  return (
    <section id="statistics" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">By The Numbers</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Quantifying my journey in AI, ML, and technology innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl text-center hover:glow transition-all duration-300 group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="inline-block glass p-4 rounded-2xl mb-6 group-hover:glow-strong"
              >
                <stat.icon className="w-8 h-8 text-primary" />
              </motion.div>

              <div className="mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>

              <p className="text-muted-foreground text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        />
      </div>
    </section>
  );
};

export default Statistics;
