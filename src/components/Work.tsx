import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

const Work = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: 'Quantum Entanglement Simulator',
      description: 'Basic quantum circuit simulation with correlation algorithms',
      tech: ['Linear Algebra', 'Quantum Computing', 'Python'],
      year: '2025',
      link: 'https://simulatordevelopment.netlify.app/',
    },
    {
      title: 'AI Personalized Learning Assistant',
      description: 'This advanced AI tutor analyzes learning patterns to provide personalized recommendations.',
      tech: ['Risk Prediction', 'ML', 'Real-time Analytics'],
      year: '2025',
      link: 'https://aitutorapp.streamlit.app/',
    },
    {
      title: 'FinBOT-AI',
      description: 'AI-powered financial assistant with Gemini 2.5 model integration',
      tech: ['Data Ingestion', 'Gemini AI', 'UI/UX'],
      year: '2025',
      link: 'https://financial-ai-chats.onrender.com/',
    },
    {
      title: 'Satya Check AI',
      description: 'NLP-powered content verification system',
      tech: ['NLP', 'NER', 'LLM Context'],
      year: '2025',
      link: 'https://satyacheck-hackathon.streamlit.app/',
    },
    {
      title: 'EchoScribe AI',
      description: 'Audio signal processing with CNN+RNN architecture',
      tech: ['Audio Processing', 'Deep Learning', 'Feature Extraction'],
      year: '2025',
      link: 'https://speechtotextconversion.streamlit.app/',
    },
    {
      title: 'Spam Email Classifier',
      description: 'Computer vision system with pose estimation',
      tech: ['TF-IDF Vectorization', 'Matplotlib', 'Scikit-learn'],
      year: '2025',
      link: 'https://spamemaildetections.streamlit.app/',
    },
  ];

  // ---------- 3D TILT EFFECT ----------
  const handleTilt = (e: any) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / 20).toFixed(2);
    const rotateY = ((rect.width / 2 - x) / 20).toFixed(2);

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
  };

  const resetTilt = (e: any) => {
    const card = e.currentTarget;
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  // ---------- CLICK RIPPLE ----------
  const handleRipple = (e: any) => {
    const card = e.currentTarget;

    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";

    const rect = card.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;

    card.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <section id="work" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">Featured Work</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Exploring the intersection of AI, machine learning, and practical applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={(e) => {
                setHoveredProject(index);
                handleTilt(e);
              }}
              onMouseMove={(e) => handleTilt(e)}
              onMouseLeave={(e) => {
                setHoveredProject(null);
                resetTilt(e);
              }}
              onClick={(e) => {
                handleRipple(e);
                window.open(project.link, "_blank");
              }}
              className="glass p-8 rounded-2xl hover:glow transition-all duration-300 group cursor-pointer relative overflow-hidden glass-hover"
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            >
              {/* Ripple container */}
              <span className="absolute inset-0 overflow-hidden pointer-events-none"></span>

              {/* Year */}
              <div className="absolute top-4 right-4 text-xs font-mono text-primary opacity-50">
                {project.year}
              </div>

              {/* Hover overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity duration-300 ${hoveredProject === index ? 'opacity-100' : ''}`} />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors flex items-start justify-between">
                  <span>{project.title}</span>
                  <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity ml-2" />
                </h3>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Ripple CSS */}
      <style>{`
        .ripple-effect {
          position: absolute;
          width: 120px;
          height: 120px;
          background: radial-gradient(circle, rgba(150, 80, 255, 0.4), transparent 70%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: ripple 0.6s ease-out;
        }

        @keyframes ripple {
          from {
            transform: translate(-50%, -50%) scale(0.2);
            opacity: 0.7;
          }
          to {
            transform: translate(-50%, -50%) scale(2.5);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Work;
