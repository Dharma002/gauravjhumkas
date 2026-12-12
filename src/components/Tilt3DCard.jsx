import { useState, useRef } from "react";

export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 15,
  glare = true,
}) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState({
    transform: "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    boxShadow: "0 10px 25px rgba(107, 29, 47, 0.08)",
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * (maxTilt * 2);
    const rotateY = (x - 0.5) * (maxTilt * 2);

    // Dynamic 3D shadow moves opposite to card tilt
    const shadowX = Math.round((0.5 - x) * 26);
    const shadowY = Math.round((0.5 - y) * 26) + 14;

    setTransformStyle({
      transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.035, 1.035, 1.035)`,
      boxShadow: `${shadowX}px ${shadowY}px 35px rgba(107, 29, 47, 0.22)`,
      transition: "transform 110ms ease-out, box-shadow 110ms ease-out",
    });

    if (glare) {
      setGlarePos({ x: x * 100, y: y * 100, opacity: 0.42 });
    }
  };

  const handleMouseLeave = () => {
    setTransformStyle({
      transform: "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      boxShadow: "0 10px 25px rgba(107, 29, 47, 0.08)",
      transition: "transform 550ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 550ms ease",
    });
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...transformStyle, transformStyle: "preserve-3d" }}
      className={`relative rounded-2xl will-change-transform ${className}`}
    >
      {children}

      {/* Dynamic Specular Gold Glare */}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 240, 185, 0.78), rgba(197, 155, 39, 0.15) 45%, transparent 72%)`,
          }}
        />
      )}
    </div>
  );
}