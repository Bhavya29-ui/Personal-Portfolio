import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Medal, Star, Zap, Award } from "lucide-react";

const achievements = [
  { icon: Trophy, title: "Smart India Hackathon 2025 – National Finalist", desc: "Led a team as National Finalist, delivering a prototype under tight deadlines demonstrating leadership and problem-solving" },
  { icon: Star, title: "Google Developer Groups – Outstanding Performance", desc: "Recognized by GDG Cloud Kochi for excellence in Season 14: Building Serverless Data Agents during Code Vipassana" },
  { icon: Award, title: "Salesforce Certified Agentforce Specialist", desc: "Earned advanced Salesforce Administrator certification, validating enterprise platform expertise" },
  { icon: Medal, title: "Oracle Cloud AI Foundations Associate", desc: "OCI 2025 Certified — demonstrated strong AI fundamentals and cloud AI services knowledge" },
  { icon: Zap, title: "Flipkart Runway Season 5", desc: "Demonstrated strong problem-solving under pressure by excelling in the timed assessment" },
  { icon: Star, title: "National-Level Qualifications", desc: "Qualified ICAT, AINCAT, and Naukri Young Turks 2025 — validating strong AI foundational knowledge" },
  { icon: Award, title: "Naukri Campus Young Turks 2025", desc: "Selected as Talent Program Participant in the national-level career readiness program" },
  { icon: Medal, title: "1M1B Green Internship Badge", desc: "Earned through self-learning sustainable technologies, demonstrating initiative and adaptability" },
  { icon: Trophy, title: "HackMela Hackathon – Participation", desc: "Actively participated in HackMela 2026, a centralized hackathon organized by FE3E, showcasing innovation and technical excellence" },
];

export const Achievements = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text inline-block">Achievements</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto grid gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover:glow-primary transition-all duration-500 group"
            >
              <div className="flex items-center gap-5">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary group-hover:from-primary group-hover:to-secondary group-hover:text-primary-foreground transition-all duration-300">
                  <a.icon size={28} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">{a.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{a.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
