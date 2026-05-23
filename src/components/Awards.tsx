import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Trophy, Star, Medal } from 'lucide-react';

const Awards = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const awards = [
    {
      icon: Trophy,
      title: 'Top 10 Participation',
      organization: 'SRM Easwari Engineering College',
      year: '2025',
      description: 'CREONIX-25 National Level Hackathon',
    },
    {
      icon: Award,
      title: 'Participated and qualified for the round-2',
      organization: 'SRM University KTR',
      year: '2025',
      description: 'AppExpo - DApp Event',
    },
    {
      icon: Star,
      title: 'Conducted 3+ Events as a Resource Person',
      organization: 'Saveethe Engineers College',
      year: '2025',
      description: 'Recognized as the Best Performer for exceptional leadership and coordination in conducting events.',
    },
    {
      icon: Medal,
      title: 'Participated in SIH',
      organization: 'MoE & AICTE',
      year: '2025',
      description: 'Earned a well mannered experience by participating in the SIH',
    },
  ];

  return (
    <section id="awards" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">Awards & Recognition</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Honored to receive recognition for innovation and excellence in expertises!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl hover:glow-strong transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl group-hover:scale-110 transition-transform">
                  <award.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {award.title}
                    </h3>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {award.year}
                    </span>
                  </div>
                  <p className="text-sm text-accent font-medium mb-3">
                    {award.organization}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { value: '20+', label: 'Projects' },
            { value: '8+', label: 'Technologies' },
            { value: '3', label: 'Awards' },
            { value: '90%', label: 'Dedication' },
          ].map((stat, index) => (
            <div key={index} className="glass p-6 rounded-xl text-center">
              <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Awards;
