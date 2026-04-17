import { useEffect, useState } from "react";

export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[100]">
      <div
        className="h-full transition-all duration-150"
        style={{
          width: `${progress}%`,
          background: `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--glow-pink)))`,
        }}
      />
    </div>
  );
};
