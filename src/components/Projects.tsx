import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { TiltCard } from "./TiltCard";

const projects = [
  {
    title: "AI-Powered Crop Yield Prediction (KRISHI-AI)",
    description: "Built ML models (XGBoost, Random Forest, Linear Regression, CNN) to predict crop yield using weather, soil, and historical agricultural data.",
    tech: ["Python", "XGBoost", "Random Forest", "CNN", "Streamlit"],
    features: [
      "90% prediction accuracy on crop yield",
      "Smart recommendations for irrigation, fertilization & pest control",
      "Interactive UI with regional language support for farmer accessibility",
    ],
    github: "https://github.com/Bhavya29-ui",
    result: "90% prediction accuracy",
  },
  {
    title: "Heart Disease Prediction",
    description: "Developed a clinical diagnostic tool predicting 10-year coronary heart disease risk using Scikit-learn with patient clinical data.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    features: [
      "87% accuracy in predicting coronary heart disease risk",
      "Feature selection to identify key risk factors",
      "Diagnostic visualizations for communicating insights",
    ],
    github: "https://github.com/Bhavya29-ui",
    result: "87% accuracy",
  },
  {
    title: "AI-Powered Sign Language Recognition (SIGN-VISION)",
    description: "Built a real-time sign language recognition web app that converts hand gestures to text and speech via camera-based detection.",
    tech: ["Node.js", "AI/ML", "Web Camera API", "Speech Synthesis"],
    features: [
      "Real-time hand gesture recognition",
      "Gesture-to-text and gesture-to-speech conversion",
      "Accessible browser-based solution — no special hardware needed",
    ],
    github: "https://github.com/Bhavya29-ui",
    result: "Accessible & hardware-free",
  },
  {
    title: "Responsive Anime Website (OTAKU)",
    description: "Solely developed OTAKU, a responsive anime streaming website with a clean, modern interface and mobile-first design.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Search functionality & trending highlights",
      "Watch features with clean UI",
      "Mobile-first, cross-device compatible design",
    ],
    github: "https://github.com/Bhavya29-ui",
    result: "Fully responsive design",
  },
];

export const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text inline-block">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
            >
              <TiltCard className="h-full">
                <div className="glass rounded-2xl p-8 h-full hover:glow-primary transition-all duration-500 gradient-border group">
                  <div className="relative">
                    <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:gradient-text transition-all">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                          {t}
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-1 mb-4">
                      {project.features.map((f) => (
                        <li key={f} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <span className="text-xs text-accent font-semibold">{project.result}</span>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github size={14} /> Code <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
