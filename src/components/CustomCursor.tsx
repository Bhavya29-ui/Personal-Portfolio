import { useEffect, useState } from "react";

export const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        className="fixed pointer-events-none z-[9999] w-4 h-4 rounded-full border-2 border-primary transition-transform duration-75"
        style={{ left: pos.x - 8, top: pos.y - 8 }}
      />
      <div
        className="fixed pointer-events-none z-[9998] w-40 h-40 rounded-full opacity-10"
        style={{
          left: pos.x - 80,
          top: pos.y - 80,
          background: `radial-gradient(circle, hsl(var(--glow-accent)), transparent 70%)`,
          transition: "left 0.3s ease-out, top 0.3s ease-out",
        }}
      />
    </>
  );
};
