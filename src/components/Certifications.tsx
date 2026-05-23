import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink, CheckCircle2 } from "lucide-react";

const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      name: "Java for Beginners",
      issuer: "IBM",
      date: "2025",
      credentialId: "N7WZQSRTBRCU",
      skills: ["Java Programming", "OOP", "DSA", "JDK, JRE, IDE"],
      // ENSURE: Your file is named exactly 'image.png' (all lowercase) 
      // and is located in the ROOT 'public' folder (not src/public).
      link: "/image.png", 
    },
    {
      name: "Generative AI Skills for Creative Content",
      issuer: "LinkedIn Learning",
      date: "2024",
      credentialId:
        "5e87e3c3495d2d9514ed08f17ab0c41e97865ffc033d853727628dd36525d018",
      skills: ["AI for Design", "Generative AI Tools", "Media Ethics"],
      link: "https://www.linkedin.com/learning/certificates/5e87e3c3495d2d9514ed08f17ab0c41e97865ffc033d853727628dd36525d018",
    },
    {
      name: "Intro to Prompt Engineering for Generative AI",
      issuer: "LinkedIn Learning",
      date: "2024",
      credentialId:
        "e834c4f852d3808b7d19eb2b3687cc7c85247ac44647732e87419eff4004685e",
      skills: ["GenAI Prompts", "Prompt Engineering", "AI Models"],
      link: "https://www.linkedin.com/learning/certificates/e834c4f852d3808b7d19eb2b3687cc7c85247ac44647732e87419eff4004685e",
    },
    {
      name: "Excel with Copilot with AI Driven Analysis",
      issuer: "LinkedIn Learning",
      date: "2024",
      credentialId:
        "46e2b0491d946830fc3fbce1c1b2bf2af8867fd0ca99e14f6520423365b4d480",
      skills: ["Microsoft Copilot", "Data Analysis", "Excel"],
      link: "https://www.linkedin.com/learning/certificates/46e2b0491d946830fc3fbce1c1b2bf2af8867fd0ca99e14f6520423365b4d480",
    },
    {
      name: "Microsoft GEN_AI Learning",
      issuer: "Microsoft",
      date: "2025",
      credentialId: "1756801400518",
      skills: ["Generative AI", "Optimising AI Tools", "AI Solutions"],
      link: "https://www.linkedin.com/in/akash-m-162414324/details/certifications/1756801400518/single-media-viewer/",
    },
    {
      name: "Microsoft Azure Learning",
      issuer: "Microsoft",
      date: "2025",
      credentialId: "1756801583364",
      skills: ["Python", "Azure Basics"],
      link: "https://www.linkedin.com/in/akash-m-162414324/details/certifications/1756801583364/single-media-viewer/",
    },
    {
      name: "Microsoft Applied_AI",
      issuer: "Microsoft",
      date: "2025",
      credentialId: "1756801773003",
      skills: ["Applied AI", "AI Tool", "Bot Framework", "AI Solutions"],
      link: "https://www.linkedin.com/in/akash-m-162414324/details/certifications/1756801773003/single-media-viewer/",
    },
    {
      name: "DSA Bootcamp",
      issuer: "Unstop",
      date: "2025",
      credentialId: "a7375f2c-6c37-4096-a18c-5f8522c9495d",
      skills: ["Critical Thinking", "LeetCode Problem Solving"],
      link: "https://unstop.com/api/course/certificate/a7375f2c-6c37-4096-a18c-5f8522c9495d/view",
    },
  ];

  const handleRipple = (e) => {
    // Logs to console to confirm click is working
    const link = e.currentTarget.getAttribute("href");
    console.log("Navigating to:", link);

    const btn = e.currentTarget;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    const rect = btn.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <section id="certifications" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
            Certifications
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Industry-recognized credentials validating my expertise in AI, ML,
            and cloud technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl hover:glow transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground bg-muted/20 px-3 py-1 rounded-full">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {cert.name}
                </h3>

                <p className="text-accent font-semibold mb-3">{cert.issuer}</p>

                <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3 h-3 text-primary" />
                  <span>ID: {cert.credentialId}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded-full bg-muted/30 text-foreground/80 border border-border/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleRipple}
                  className="relative z-20 overflow-hidden inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-all border border-primary/30 px-4 py-2 rounded-lg cursor-pointer"
                >
                  View Certificate
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Backgrounds */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl animate-float pointer-events-none" />
      <div
        className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-l from-accent/5 to-transparent rounded-full blur-3xl animate-float pointer-events-none"
        style={{ animationDelay: "3s" }}
      />

      <style>{`
        .ripple {
          position: absolute;
          width: 100px;
          height: 100px;
          background: radial-gradient(circle, rgba(150, 80, 255, 0.4), transparent 70%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: rippleAnim 0.6s ease-out;
        }
        @keyframes rippleAnim {
          from {
            transform: translate(-50%, -50%) scale(0.2);
            opacity: 0.8;
          }
          to {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;