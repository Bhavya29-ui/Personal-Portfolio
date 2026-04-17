import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Talent Shine India Pvt. Ltd",
    role: "Machine Learning with Python Intern",
    duration: "June 2025",
    location: "Remote",
    achievements: [
      "Developed and optimized machine learning models using Python, Scikit-learn, and TensorFlow",
      "Applied data pre-processing, feature engineering, cross-validation, and model evaluation techniques",
      "Improved predictive performance through systematic model optimization",
    ],
  },
  {
    company: "Nasscom Future Skills Prime",
    role: "Google Cloud Generative AI Intern",
    duration: "July 2025",
    location: "Remote",
    achievements: [
      "Developed and deployed Generative AI solutions using Google Cloud Platform (Vertex AI, Generative AI Studio)",
      "Leveraged Python and TensorFlow for workflow automation and model integration",
    ],
  },
  {
    company: "ServiceNow – SmartBridge",
    role: "ServiceNow Virtual Internship",
    duration: "Dec 2025 – Jan 2026",
    location: "Remote",
    achievements: [
      "Mastered ServiceNow Administration, Flow Designer, and Reporting with strong ITSM foundation",
      "Automated workflows and validated processes using Automated Test Framework (ATF)",
      "Implemented platform configurations and enhanced service delivery performance",
    ],
  },
];

export const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text inline-block">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-glow-pink" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.3 }}
              className="relative pl-20 pb-12 last:pb-0"
            >
              <div className="absolute left-5 w-7 h-7 rounded-full bg-background border-2 border-primary flex items-center justify-center glow-primary">
                <Briefcase size={12} className="text-primary" />
              </div>

              <div className="glass rounded-2xl p-8 hover:glow-primary transition-all duration-500">
                <div className="flex flex-wrap items-center justify-between mb-2">
                  <h3 className="font-heading font-bold text-xl text-foreground">{exp.role}</h3>
                  <span className="text-xs text-accent font-semibold">{exp.duration}</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-primary font-heading font-medium">{exp.company}</p>
                  <span className="text-xs text-muted-foreground">• {exp.location}</span>
                </div>
                <ul className="space-y-2">
                  {exp.achievements.map((a) => (
                    <li key={a} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
