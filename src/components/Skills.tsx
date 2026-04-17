import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 75 },
    ],
  },
  {
    title: "Generative AI / ML",
    skills: [
      { name: "Machine Learning", level: 88 },
      { name: "Generative AI", level: 85 },
      { name: "Prompt Engineering", level: 82 },
    ],
  },
  {
    title: "ML Frameworks & Libraries",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "Scikit-learn", level: 88 },
      { name: "Keras", level: 78 },
      { name: "XGBoost", level: 80 },
    ],
  },
  {
    title: "Data Science Libraries",
    skills: [
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 90 },
      { name: "Matplotlib", level: 85 },
      { name: "Seaborn", level: 85 },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Jupyter Notebook", level: 90 },
      { name: "VS Code", level: 88 },
      { name: "Google Cloud (Vertex AI)", level: 80 },
      { name: "GitHub", level: 85 },
      { name: "Git", level: 85 },
      { name: "MS Office / Excel", level: 82 },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "HTML5", level: 80 },
      { name: "CSS3", level: 78 },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Team Leadership", level: 90 },
      { name: "Problem Solving", level: 92 },
      { name: "Communication", level: 88 },
      { name: "Adaptability", level: 87 },
    ],
  },
];

export const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text inline-block">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1 }}
              className="glass rounded-2xl p-8 hover:glow-primary transition-all duration-500"
            >
              <h3 className="font-heading font-semibold text-lg text-foreground mb-6">{cat.title}</h3>
              <div className="space-y-5">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{skill.name}</span>
                      <span className="text-xs text-primary font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: ci * 0.1 + si * 0.08, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
