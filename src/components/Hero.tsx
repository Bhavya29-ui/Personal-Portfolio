import { motion } from "framer-motion";
import { Linkedin, Github, ArrowDown } from "lucide-react";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import profileImg from "@/assets/profile.jpeg";

export const Hero = () => {
  const typed = useTypingEffect([
    "CSE AIML Student",
    "ML & GenAI Enthusiast",
    "Google Cloud AI Intern",
    "Smart India Hackathon Finalist",
  ]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={profileImg} alt="" className="w-full h-full object-cover object-top scale-110 blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full animate-blob blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/15 rounded-full animate-blob blur-3xl" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-glow-accent/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: "4s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-primary font-heading text-sm tracking-[0.3em] uppercase"
            >
              Welcome to my portfolio
            </motion.p>

            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
              <span className="text-foreground">Bhavya Sri</span>
              <br />
              <span className="text-foreground">Ramya Lakshmi</span>
              <br />
              <span className="gradient-text text-glow">Bikkina</span>
            </h1>

            <div className="h-8 flex items-center">
              <span className="text-xl md:text-2xl text-muted-foreground font-heading">
                {typed}
                <span className="animate-pulse text-primary">|</span>
              </span>
            </div>

            <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
              Turning Ideas into Intelligent Solutions — crafting real-world impact with AI, machine learning, and creative engineering.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="https://www.linkedin.com/in/bhavya-sri-bikkina-46bb51350"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-3 rounded-xl font-heading font-semibold text-sm overflow-hidden glow-primary transition-all duration-300 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-xl" />
                <span className="relative text-primary-foreground flex items-center gap-2">
                  <Linkedin size={18} /> View LinkedIn
                </span>
              </a>
              <a
                href="https://github.com/Bhavya29-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-3 rounded-xl font-heading font-semibold text-sm glass gradient-border hover:scale-105 transition-all duration-300 text-foreground flex items-center gap-2"
              >
                <Github size={18} /> View GitHub
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-glow-pink rounded-full blur-2xl opacity-30 animate-gradient" />
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-2 border-border/50 shadow-2xl">
                <img src={profileImg} alt="Bhavya Sri Bikkina" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
};
