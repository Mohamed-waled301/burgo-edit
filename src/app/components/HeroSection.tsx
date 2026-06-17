import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import real burger layer PNGs
import bunsImg from "../../assets/buns.png";
import tomatoImg from "../../assets/tomato.png";
import lettuceImg from "../../assets/lettuce.png";
import cheeseImg from "../../assets/cheese.png";
import pattyImg from "../../assets/patty.png";

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
  {
    id: "top-bun",
    label: "Top Bun",
    startY: -320,
    startRotate: -12,
    finalY: -110,
    zIndex: 7,
    height: 85,
    isBunTop: true,
    imgSrc: bunsImg,
    alt: "Brioche top bun",
  },
  {
    id: "tomato",
    label: "Vine Tomatoes",
    startY: -220,
    startRotate: 15,
    finalY: -65,
    zIndex: 6,
    height: 45,
    imgSrc: tomatoImg,
    alt: "Fresh tomato slices",
  },
  {
    id: "lettuce",
    label: "Crispy Lettuce",
    startY: -120,
    startRotate: -8,
    finalY: -40,
    zIndex: 5,
    height: 60,
    imgSrc: lettuceImg,
    alt: "Fresh crisp lettuce leaf",
  },
  {
    id: "cheese",
    label: "Aged Cheddar",
    startY: 20,
    startRotate: 12,
    finalY: -10,
    zIndex: 4,
    height: 50,
    imgSrc: cheeseImg,
    alt: "Melted aged cheddar cheese",
  },
  {
    id: "patty",
    label: "Wagyu Beef Patty",
    startY: 140,
    startRotate: -10,
    finalY: 15,
    zIndex: 3,
    height: 80,
    imgSrc: pattyImg,
    alt: "Sizzling wagyu beef patty",
  },
  {
    id: "bottom-bun",
    label: "Bottom Bun",
    startY: 260,
    startRotate: 6,
    finalY: 65,
    zIndex: 2,
    height: 55,
    isBunBottom: true,
    imgSrc: bunsImg,
    alt: "Toasted brioche bottom bun",
  },
];


export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const assemblyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial positions for assembly (outer divs)
      INGREDIENTS.forEach((ing, i) => {
        gsap.set(assemblyRefs.current[i], {
          y: ing.startY,
          rotate: ing.startRotate,
          opacity: 0,
        });
      });

      // Entrance animation for text
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.7 }
      );

      // Ingredient reveal on load (on outer divs)
      INGREDIENTS.forEach((_, i) => {
        gsap.to(assemblyRefs.current[i], {
          opacity: 1,
          duration: 0.6,
          delay: 0.5 + i * 0.12,
          ease: "power2.out",
        });
      });

      // Subtle float animation on inner divs
      INGREDIENTS.forEach((ing, i) => {
        gsap.set(floatRefs.current[i], { y: 0 });
        gsap.to(floatRefs.current[i], {
          y: i % 2 === 0 ? -12 : 12,
          duration: 2.5 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2,
        });
      });

      // ScrollTrigger: assemble burger (outer divs)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=900",
          scrub: 1.2,
          pin: true,
        },
      });

      INGREDIENTS.forEach((ing, i) => {
        tl.to(
          assemblyRefs.current[i],
          {
            y: ing.finalY,
            rotate: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          i * 0.15
        );
      });

      // Glow pulse on assembly
      tl.to(
        glowRef.current,
        { opacity: 1, scale: 1.2, duration: 0.8, ease: "power2.out" },
        0.6
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,80,32,0.18) 0%, transparent 70%), #0a0a0b",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        gap: "4rem",
        padding: "0 6vw",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Cinematic ambient light */}
      <div style={{ position: "absolute", top: "10%", right: "30%", width: 600, height: 400, background: "radial-gradient(ellipse, rgba(232,169,77,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "5%", left: "10%", width: 400, height: 300, background: "radial-gradient(ellipse, rgba(200,121,58,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Left: Text */}
      <div ref={headlineRef} style={{ zIndex: 10 }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#e8a94d", marginBottom: "1.2rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span style={{ display: "inline-block", width: 28, height: 1, background: "#e8a94d" }} />
          Crafted with Obsession
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 900, lineHeight: 1.05, color: "#f0ece4", marginBottom: "1.5rem" }}>
          The Art of the<br />
          <em style={{ color: "#e8a94d", fontStyle: "italic" }}>Perfect Burger</em>
        </h1>
        <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(240,236,228,0.65)", maxWidth: 440, marginBottom: "2.5rem" }}>
          Wagyu beef. Aged cheddar. Brioche baked fresh each morning. Every element engineered for transcendence.
        </p>
        <div ref={ctaRef} style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <CTAButton primary href="#menu">Explore the Menu</CTAButton>
          <CTAButton primary={false} href="#story">Our Story</CTAButton>
        </div>
        <div style={{ marginTop: "3rem", display: "flex", gap: "2.5rem" }}>
          {[{ val: "12+", label: "Years Crafting" }, { val: "98%", label: "Happy Guests" }, { val: "3★", label: "Michelin Recognition" }].map(({ val, label }) => (
            <div key={label}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 700, color: "#e8a94d" }}>{val}</div>
              <div style={{ fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(240,236,228,0.45)", marginTop: "0.2rem" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Burger assembly stage */}
      <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        {/* Glow underneath assembled burger */}
        <div
          ref={glowRef}
          style={{ position: "absolute", top: "55%", left: "calc(50% - 170px)", width: 340, height: 80, background: "radial-gradient(ellipse, rgba(232,169,77,0.4) 0%, transparent 70%)", borderRadius: "50%", opacity: 0, filter: "blur(20px)", pointerEvents: "none" }}
        />

        {/* Plate */}
        <div style={{ position: "absolute", top: "58%", left: "calc(50% - 160px)", width: 320, height: 20, background: "radial-gradient(ellipse, rgba(255,255,255,0.06) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(3px)" }} />

        {/* Ingredients */}
        <div style={{ position: "absolute", top: "45%", left: "calc(50% - 140px)", width: 280, height: 1 }}>
          {INGREDIENTS.map((ing, i) => {
            return (
              <div
                key={ing.id}
                ref={(el) => { assemblyRefs.current[i] = el; }}
                style={{
                  position: "absolute",
                  width: "100%",
                  height: ing.height,
                  zIndex: ing.zIndex,
                  willChange: "transform, opacity",
                }}
              >
                <div
                  ref={(el) => { floatRefs.current[i] = el; }}
                  style={{
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url(${ing.imgSrc})`,
                    backgroundSize: ing.isBunTop || ing.isBunBottom ? "100% 200%" : "contain",
                    backgroundPosition: ing.isBunTop ? "top" : ing.isBunBottom ? "bottom" : "center",
                    backgroundRepeat: "no-repeat",
                    cursor: "default",
                    filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.55))",
                  }}
                  title={ing.label}
                />
              </div>
            );
          })}
        </div>

        {/* Scroll hint */}
        <div style={{ position: "absolute", bottom: "8%", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(240,236,228,0.35)" }}>Scroll to assemble</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(232,169,77,0.5), transparent)", animation: "pulse-line 2s ease-in-out infinite" }} />
        </div>
      </div>

      <style>{`
        @keyframes pulse-line {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}

function CTAButton({ children, primary, href }: { children: React.ReactNode; primary: boolean; href: string }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.8rem 2rem",
        borderRadius: "3rem",
        fontFamily: "var(--font-body)",
        fontSize: "0.9rem",
        fontWeight: 600,
        letterSpacing: "0.03em",
        textDecoration: "none",
        cursor: "pointer",
        transition: "all 0.3s ease",
        ...(primary
          ? {
              background: "linear-gradient(135deg, #e8a94d, #c8793a)",
              color: "#0a0a0b",
              boxShadow: "0 0 25px rgba(232,169,77,0.35), 0 4px 15px rgba(0,0,0,0.3)",
              border: "none",
            }
          : {
              background: "transparent",
              color: "#f0ece4",
              border: "1px solid rgba(240,236,228,0.2)",
              boxShadow: "none",
            }),
      }}
      onMouseEnter={(e) => {
        if (primary) {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(232,169,77,0.6), 0 4px 20px rgba(0,0,0,0.4)";
          (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
        } else {
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,169,77,0.5)";
          (e.currentTarget as HTMLElement).style.color = "#e8a94d";
        }
      }}
      onMouseLeave={(e) => {
        if (primary) {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 0 25px rgba(232,169,77,0.35), 0 4px 15px rgba(0,0,0,0.3)";
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        } else {
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,236,228,0.2)";
          (e.currentTarget as HTMLElement).style.color = "#f0ece4";
        }
      }}
    >
      {children}
    </a>
  );
}
