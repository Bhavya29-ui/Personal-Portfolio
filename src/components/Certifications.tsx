import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";
import { TiltCard } from "./TiltCard";

const certifications = [
  { title: "Salesforce Certified Agentforce Specialist", issuer: "Salesforce (Advanced Administrator)", date: "2025" },
  { title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate", issuer: "Oracle", date: "2025" },
  { title: "Google Cloud Generative AI", issuer: "Nasscom Future Skills Prime", date: "2025" },
  { title: "Responsible & Safe AI Systems", issuer: "NPTEL (Score: 66%)", date: "2025" },
  { title: "1M1B Green Internship Badge", issuer: "1M1B Foundation", date: "2025" },
  { title: "Machine Learning with Python", issuer: "Talent Shine India", date: "2025" },
  { title: "Quantum Fundamentals", issuer: "Amaravati Quantum Valley, Qubitech & WISER", date: "2025–2026" },
  { title: "AI Skills Passport", issuer: "EY & Microsoft", date: "2025" },
];

export const Certifications = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text inline-block">Certifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <TiltCard className="h-full">
                <div className="glass rounded-2xl p-6 h-full hover:glow-primary transition-all duration-500 gradient-border group cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Award size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                      <p className="text-xs text-accent mt-2">{cert.date}</p>
                    </div>
                    <ExternalLink size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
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
