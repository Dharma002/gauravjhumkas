const PARTICLES = [
  { left: "8%", bottom: "10%", size: 6, duration: 5.5, delay: 0 },
  { left: "18%", bottom: "20%", size: 4, duration: 4.8, delay: 1.1 },
  { left: "28%", bottom: "8%", size: 7, duration: 6.2, delay: 2.3 },
  { left: "38%", bottom: "15%", size: 5, duration: 5.0, delay: 0.7 },
  { left: "48%", bottom: "5%", size: 6, duration: 6.5, delay: 1.8 },
  { left: "58%", bottom: "18%", size: 4, duration: 4.5, delay: 2.9 },
  { left: "68%", bottom: "12%", size: 7, duration: 5.8, delay: 0.4 },
  { left: "78%", bottom: "22%", size: 5, duration: 5.2, delay: 1.5 },
  { left: "88%", bottom: "10%", size: 6, duration: 6.0, delay: 2.1 },
  { left: "94%", bottom: "16%", size: 4, duration: 4.9, delay: 0.9 },
];

export default function GoldenParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          style={{
            left: p.left,
            bottom: p.bottom,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
          className="animate-particle absolute rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.95)]"
        />
      ))}
    </div>
  );
}