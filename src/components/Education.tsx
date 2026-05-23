import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      degree: 'Bachelor of Technology in Artificial Intelligence and Data Science',
      institution: 'Saveetha Engineering College',
      period: '2024 - 2028',
      cgpa: 9.1,
      grade: 'First Class',
      achievements: [
        'Specialized in Artificial Intelligence & Machine Learning with strong academic excellence',
        'Lead Developer for multiple college tech events and project expos',
        'Hands-on experience building real-world AI projects (CV, NLP, QC, Assistants)',
        'Recognized for outstanding performance in academics, projects, and hackathons'
      ]
    },
    {
      degree: 'Higher Secondary Education (11th & 12th)',
      institution: 'St.Marys Mat.Hr.Sec.School',
      period: '2022- 2024',
      percentage: 93,
      grade: 'Outstanding Performance',
      achievements: [
        'Specialized in Science Stream with Computer Science, building a strong technical foundation',
        'Achieved top scores among my peers',
        'Excelled in showcasing my analytical and problem-solving skills',
        'Awarded Best Student in Science Stream for two consecutive years'
      ]
    },
    {
      degree: 'Secondary School Education (10th)',
      institution: 'St.Marys Mat.Hr.Sec.School',
      period: '2010 - 2022',
      percentage: 93,
      grade: 'Exemplary Achievement',
      achievements: [
        'Secured a perfect score in all subjects, strong in demonstrating my analytical and quantitative skills',
        'Winner of multiple academic excellence awards',
        'Rank Holder in my class',
        'Builded many of science Projects and participated in various inter-school competitions'
      ]
    }
  ];

  // Convert percentage → 10-point scale
  const getScore = (edu: any) => {
    if (edu.cgpa) return edu.cgpa;
    if (edu.percentage) return (edu.percentage / 100) * 10;
    return 0;
  };

  return (
    <section id="education" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">Education</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A blend of academic excellence and real-world experience in cutting-edge technologies, built on a strong and reliable technical foundation.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-12">
          {education.map((edu, index) => {
            const score = getScore(edu);
            const circleRadius = 48;
            const circumference = 2 * Math.PI * circleRadius;
            const offset = circumference - (score / 10) * circumference;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-8 md:p-10 rounded-3xl hover:glow transition-all duration-300 group relative overflow-hidden"
              >

                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">

                    {/* LEFT SIDE */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <GraduationCap className="w-8 h-8 text-primary" />
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                          {edu.degree}
                        </h3>
                      </div>

                      <p className="text-lg text-accent font-semibold mb-2">{edu.institution}</p>

                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    {/* RIGHT SIDE: GLOWING PROGRESS RING */}
                    <div className="flex flex-col items-center md:items-end gap-3">

                      {/* Circular Progress */}
                      <div className="relative w-28 h-28 flex items-center justify-center">

                        <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                          {/* Background Circle */}
                          <circle
                            cx="56"
                            cy="56"
                            r={circleRadius}
                            stroke="#292929"
                            strokeWidth="10"
                            fill="none"
                          />

                          {/* Gradient Definition */}
                          <defs>
                            <linearGradient id="cgpaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#7b3fe4" />
                              <stop offset="100%" stopColor="#bc60ff" />
                            </linearGradient>
                          </defs>

                          {/* Progress Circle */}
                          <circle
                            cx="56"
                            cy="56"
                            r={circleRadius}
                            stroke="url(#cgpaGradient)"
                            strokeWidth="10"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            className="drop-shadow-[0_0_12px_rgba(188,96,255,0.7)] transition-all duration-700"
                          />
                        </svg>

                        {/* Center Text */}
                        <div className="absolute text-center">
                          <div className="text-2xl font-bold gradient-text">
                            {edu.cgpa ? edu.cgpa : edu.percentage + '%'}
                          </div>
                          <div className="text-xs text-muted-foreground tracking-wider">
                            {edu.cgpa ? 'CGPA' : 'Percentage'}
                          </div>
                        </div>
                      </div>

                      {/* Grade */}
                      <div className="flex items-center gap-2 text-primary">
                        <Award className="w-4 h-4" />
                        <span className="text-sm font-medium">{edu.grade}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="border-t border-border/50 pt-6">
                    <h4 className="text-lg font-semibold mb-4 text-foreground">Key Highlights</h4>

                    <div className="grid md:grid-cols-2 gap-3">
                      {edu.achievements.map((achievement, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                          className="flex items-start gap-3 p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                          <p className="text-sm text-foreground/80">{achievement}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating Background */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
    </section>
  );
};

export default Education;
