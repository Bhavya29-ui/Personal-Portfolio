import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Lightbulb, Rocket, GraduationCap } from "lucide-react";

export const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const strengths = [
    { icon: Target, title: "Problem Solver", desc: "National Finalist at Smart India Hackathon 2025 — excels under pressure with analytical thinking" },
    { icon: Lightbulb, title: "AI/ML Specialist", desc: "Hands-on experience with TensorFlow, Scikit-learn, XGBoost, and Google Cloud Generative AI" },
    { icon: Rocket, title: "Innovation Driven", desc: "Built real-world AI solutions — from crop yield prediction to sign language recognition" },
    { icon: GraduationCap, title: "Academic Excellence", desc: "B.Tech AIML with 8.82 CGPA at BVC Engineering College" },
  ];

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text inline-block">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm <span className="text-foreground font-semibold">Bhavya Sri Ramya Lakshmi Bikkina</span>, a B.Tech student in Computer Science & Engineering (AIML) at Bonam Venkata Chalamayya Engineering College, Andhra Pradesh, with an 8.82 CGPA.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I specialize in Machine Learning, Generative AI, and cloud-based AI solutions. With internship experience at Talent Shine India, Nasscom Future Skills Prime (Google Cloud GenAI), and ServiceNow via SmartBridge, I've developed and deployed real-world ML models and automated enterprise workflows.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              As a National Finalist at Smart India Hackathon 2025 and a Salesforce Certified Agentforce Specialist, I combine strong technical skills with leadership and a drive to build intelligent solutions that create real impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid gap-6"
          >
            {strengths.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15 }}
                className="glass rounded-2xl p-6 hover:glow-primary transition-all duration-500 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <s.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-lg">{s.title}</h3>
                    <p className="text-muted-foreground mt-1">{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
