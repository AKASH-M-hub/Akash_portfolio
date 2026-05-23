import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Expertise = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: 'Machine Learning', level: 80 },
    { name: 'Communication', level: 90 },
    { name: 'Python', level: 82 },
    { name: 'TensorFlow/PyTorch', level:  50 },
    { name: 'Natural Language Processing', level: 50 },
    { name: 'ChatBot Development', level: 80 },
    { name: 'Data Science', level: 75 },
    { name: 'Web Development', level: 70 },
  ];

  const categories = [
    {
      title: 'AI & Machine Learning',
      items: ['Neural Networks', 'LLMs', 'Computer Vision', 'NLP', 'Reinforcement Learning'],
    },
    {
      title: 'Data Science',
      items: ['Statistical Analysis', 'Data Visualization', 'Big Data', 'Pandas/NumPy', 'Scikit-learn'],
    },
    {
      title: 'Development',
      items: ['Python', 'JavaScript/TypeScript', 'React', 'Node.js', 'FastAPI'],
    },
    {
      title: 'Tools & Platforms',
      items: ['TensorFlow', 'PyTorch', 'Deployment', 'Git', 'AWS/GCP'],
    },
  ];

  return (
    <section id="expertise" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive skill set spanning AI, data science, and modern development
          </p>
        </motion.div>

        {/* Skill bars */}
        <div className="mb-20 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-primary font-mono text-sm">{skill.level}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: index * 0.05 + 0.3 }}
                    className="h-full gradient-bg"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-6 text-primary">{category.title}</h3>
              <ul className="space-y-3">
                {category.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex items-center text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
