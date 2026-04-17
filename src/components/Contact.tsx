import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Linkedin, Github, Mail, MapPin } from "lucide-react";

export const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text inline-block">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm always open to discussing new opportunities, collaborations, and innovative AI projects. Feel free to reach out!
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-muted-foreground">
                <Mail size={20} className="text-primary" />
                <a href="mailto:sribhavyasri597@gmail.com" className="hover:text-primary transition-colors">sribhavyasri597@gmail.com</a>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <MapPin size={20} className="text-primary" />
                <span>Andhra Pradesh, India</span>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/bhavya-sri-bikkina-46bb51350"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 glass rounded-xl hover:glow-primary transition-all duration-300 text-muted-foreground hover:text-primary"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/Bhavya29-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 glass rounded-xl hover:glow-primary transition-all duration-300 text-muted-foreground hover:text-primary"
              >
                <Github size={24} />
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-8 space-y-6"
          >
            <div>
              <label className="text-sm text-muted-foreground block mb-2">Name</label>
              <input
                type="text"
                required
                className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground block mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground block mb-2">Message</label>
              <textarea
                required
                rows={4}
                className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-heading font-semibold text-primary-foreground relative overflow-hidden group glow-primary transition-all hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary" />
              <span className="relative flex items-center justify-center gap-2">
                {submitted ? "Message Sent! ✨" : <><Send size={18} /> Send Message</>}
              </span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
