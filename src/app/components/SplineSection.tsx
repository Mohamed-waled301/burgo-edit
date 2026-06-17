import { useState } from "react";

export function SplineSection() {
  const [opened, setOpened] = useState(false);

  return (
    <section style={{ padding: "6rem 6vw", background: "#0d0d12", position: "relative", overflow: "hidden" }}>
      {/* Ambient glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 700, height: 400, background: "radial-gradient(ellipse, rgba(200,121,58,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        {/* Left: Text */}
        <div>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#c8793a", marginBottom: "1rem" }}>
            — Interactive 3D Experience —
          </p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 900, color: "#f0ece4", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Unbox the<br /><em style={{ color: "#e8a94d", fontStyle: "italic" }}>Perfection</em>
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(240,236,228,0.6)", marginBottom: "2rem" }}>
            Our signature packaging is an experience in itself. Click the box to reveal what awaits inside — crafted with the same obsession as every ingredient.
          </p>
          <button
            onClick={() => setOpened(!opened)}
            style={{
              background: "linear-gradient(135deg, #e8a94d, #c8793a)",
              color: "#0a0a0b",
              border: "none",
              padding: "0.85rem 2.2rem",
              borderRadius: "3rem",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "0.04em",
              boxShadow: "0 0 30px rgba(232,169,77,0.35)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 50px rgba(232,169,77,0.6)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px) scale(1.02)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(232,169,77,0.35)";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            {opened ? "Close the Box" : "Open the Box"}
          </button>
        </div>

        {/* Right: Spline 3D Viewer placeholder */}
        <div
          style={{
            position: "relative",
            height: 480,
            borderRadius: "2rem",
            background: "rgba(255,255,255,0.02)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(232,169,77,0.15)",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* Spline embed — replace the URL with your actual Spline scene URL */}
          <iframe
            src="https://my.spline.design/untitled-CZeKaBFBBuoakJkHQI2lRgDN/"
            style={{ width: "100%", height: "100%", border: "none" }}
            title="Interactive 3D Burger Box"
            allow="autoplay"
          />

          {/* Overlay if iframe unavailable — shows a 3D-CSS box mockup */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(10,10,11,0.85)",
              opacity: 0,
              transition: "opacity 0.4s",
              pointerEvents: "none",
            }}
            className="spline-fallback"
          >
            <BurgerBoxCSS opened={opened} />
          </div>

          {/* Gradient border glow */}
          <div style={{ position: "absolute", inset: 0, borderRadius: "2rem", border: "1px solid rgba(232,169,77,0.1)", pointerEvents: "none" }} />
        </div>
      </div>

      {/* Spline scene note */}
      <p style={{ textAlign: "center", marginTop: "2rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "rgba(240,236,228,0.2)", letterSpacing: "0.1em" }}>
        Replace the iframe src with your Spline scene URL · scene by @splinetool
      </p>
    </section>
  );
}

function BurgerBoxCSS({ opened }: { opened: boolean }) {
  return (
    <div style={{ perspective: 600, width: 180, height: 180, position: "relative" }}>
      <style>{`
        .burger-box { width: 180px; height: 160px; position: relative; transform-style: preserve-3d; transition: transform 1s cubic-bezier(0.34,1.56,0.64,1); transform: rotateY(-20deg) rotateX(15deg); }
        .box-face { position: absolute; border: 1px solid rgba(232,169,77,0.3); }
        .box-lid { position: absolute; width: 180px; height: 55px; background: linear-gradient(135deg, #c8793a, #8a5020); top: 0; transform-origin: top center; transition: transform 1s ease; border-radius: 4px 4px 0 0; }
        .box-lid.open { transform: rotateX(-120deg); }
        .box-body { position: absolute; width: 180px; height: 110px; background: linear-gradient(135deg, #1a1a1f, #111114); top: 50px; border-radius: 0 0 8px 8px; border: 1px solid rgba(232,169,77,0.2); display: flex; align-items: center; justify-content: center; }
        .box-burger { font-size: 3rem; opacity: 0; transition: opacity 0.4s ease 0.5s; }
        .box-burger.visible { opacity: 1; }
      `}</style>
      <div className="burger-box">
        <div className={`box-lid ${opened ? "open" : ""}`} />
        <div className="box-body">
          <div className={`box-burger ${opened ? "visible" : ""}`}>🍔</div>
        </div>
      </div>
    </div>
  );
}
