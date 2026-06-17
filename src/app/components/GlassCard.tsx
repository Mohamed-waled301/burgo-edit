import { useRef, useState } from "react";

interface GlassCardProps {
  name: string;
  price: string;
  description: string;
  badge?: string;
  calories: string;
  imageSrc: string;
  accentColor?: string;
}

export function GlassCard({ name, price, description, badge, calories, imageSrc, accentColor = "#e8a94d" }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 14, y: -x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        borderRadius: "1.5rem",
        overflow: "hidden",
        cursor: "pointer",
        transformStyle: "preserve-3d",
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.02 : 1})`,
        transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
        willChange: "transform",
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${isHovered ? `${accentColor}44` : "rgba(255,255,255,0.07)"}`,
        boxShadow: isHovered
          ? `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${accentColor}22, inset 0 1px 0 rgba(255,255,255,0.1)`
          : "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      {/* Specular highlight on hover */}
      {isHovered && (
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10,
          background: `radial-gradient(circle at ${50 + tilt.y * 3}% ${50 + tilt.x * 3}%, rgba(255,255,255,0.07) 0%, transparent 60%)`,
          borderRadius: "1.5rem",
        }} />
      )}

      {/* Image */}
      <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
        <img
          src={imageSrc}
          alt={name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease", transform: isHovered ? "scale(1.08)" : "scale(1)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(10,10,11,0.9) 100%)" }} />
        {badge && (
          <div style={{ position: "absolute", top: 14, left: 14, background: accentColor, color: "#0a0a0b", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.3rem 0.75rem", borderRadius: "2rem" }}>
            {badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "1.4rem 1.5rem 1.6rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.6rem" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "#f0ece4", lineHeight: 1.2 }}>{name}</h3>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: accentColor }}>{price}</span>
        </div>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.6, color: "rgba(240,236,228,0.6)", marginBottom: "1.2rem" }}>{description}</p>

        {/* Footer row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "rgba(240,236,228,0.35)", letterSpacing: "0.08em" }}>{calories} kcal</span>
          <button
            style={{
              background: "transparent",
              border: `1px solid ${accentColor}55`,
              color: accentColor,
              padding: "0.45rem 1.1rem",
              borderRadius: "2rem",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = accentColor;
              (e.currentTarget as HTMLElement).style.color = "#0a0a0b";
              (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${accentColor}55`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = accentColor;
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
