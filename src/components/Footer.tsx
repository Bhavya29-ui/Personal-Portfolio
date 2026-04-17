import { Linkedin, Github, Heart } from "lucide-react";

export const Footer = () => (
  <footer className="py-8 border-t border-border/50">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground flex items-center gap-1">
        Built with <Heart size={14} className="text-glow-pink" /> by Bhavya Sri Bikkina
      </p>
      <div className="flex gap-4">
        <a href="https://www.linkedin.com/in/bhavya-sri-bikkina-46bb51350" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={18} /></a>
        <a href="https://github.com/Bhavya29-ui" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Github size={18} /></a>
      </div>
      <p className="text-xs text-muted-foreground">© 2026 All rights reserved.</p>
    </div>
  </footer>
);
