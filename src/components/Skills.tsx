import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Brain, Database, Sparkles, Network, Cpu } from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      icon: Brain,
      title: "Machine Learning",
      skills: [
        { name: "TensorFlow", level: 50 },
        { name: "PyTorch", level: 55 },
        { name: "Scikit-learn", level: 42 },
        { name: "Keras", level: 38 },
      ]
    },
    {
      icon: Code2,
      title: "Programming",
      skills: [
        { name: "Python", level: 80 },
        { name: "Java", level: 60 },
        { name: "C", level: 50 },
        { name: "HTML / CSS / JS", level: 70 },
      ]
    },
    {
      icon: Database,
      title: "Data Science",
      skills: [
        { name: "Pandas", level: 93 },
        { name: "NumPy", level: 91 },
        { name: "Matplotlib", level: 87 },
        { name: "SQL", level: 89 },
      ]
    },
    {
      icon: Sparkles,
      title: "Deep Learning",
      skills: [
        { name: "CNN", level: 40 },
        { name: "RNN/LSTM", level: 45 },
        { name: "Transformers", level: 49 },
        { name: "GANs", level: 32 },
      ]
    },
    {
      icon: Network,
      title: "Web Technologies",
      skills: [
        { name: "React", level: 60 },
        { name: "Node.js", level: 65 },
        { name: "TypeScript", level: 52 },
        { name: "Three.js", level: 60 },
      ]
    },
    {
      icon: Cpu,
      title: "AI Tools",
      skills: [
        { name: "Gemini AI", level: 92 },
        { name: "OpenAI GPT", level: 89 },
        { name: "Hugging Face", level: 63 },
        { name: "LangChain", level: 50 },
      ]
    },
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">Technical Skills</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="glass p-6 rounded-3xl hover:glow transition-all duration-300 glass-hover"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="glass p-3 rounded-xl">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-foreground">{skill.name}</span>
                      <span className="text-sm text-primary font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                        className="h-full gradient-bg rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>
    </section>
  );
};

export default Skills;
