export function StorySection() {
  return (
    <section id="story" style={{ padding: "8rem 6vw", background: "#0a0a0b", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "40%", height: 1, background: "linear-gradient(to right, transparent, rgba(232,169,77,0.25), transparent)" }} />
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
          {/* Images */}
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: "1.5rem", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}>
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop&auto=format"
                alt="LuxeBurger kitchen"
                style={{ width: "100%", height: 340, objectFit: "cover" }}
              />
            </div>
            {/* Floating accent card */}
            <div style={{
              position: "absolute",
              bottom: -30,
              right: -30,
              padding: "1.4rem 1.6rem",
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(232,169,77,0.2)",
              borderRadius: "1.2rem",
              boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
              width: 200,
            }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 900, color: "#e8a94d", lineHeight: 1 }}>2012</div>
              <div style={{ fontSize: "0.8rem", color: "rgba(240,236,228,0.6)", marginTop: "0.3rem", lineHeight: 1.4 }}>Year we first opened our doors in Manhattan</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#e8a94d", marginBottom: "1rem" }}>
              — Our Philosophy —
            </p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#f0ece4", lineHeight: 1.15, marginBottom: "1.5rem" }}>
              Obsession is the<br /><em style={{ color: "#e8a94d", fontStyle: "italic" }}>only ingredient</em><br />that matters
            </h2>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "rgba(240,236,228,0.65)", marginBottom: "1.2rem" }}>
              We source our Wagyu from a single ranch in Kagoshima, Japan. Our brioche is proofed for 72 hours. Our sauces age in barrels. Nothing is rushed, nothing compromised.
            </p>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "rgba(240,236,228,0.5)", marginBottom: "2.5rem" }}>
              LuxeBurger began as a bet — that the world's finest burger could silence the room. A decade later, three Michelin stars are our answer.
            </p>
            <div style={{ display: "flex", gap: "3rem" }}>
              {[{ val: "73°C", label: "Wagyu core temp" }, { val: "72h", label: "Brioche proof time" }, { val: "1", label: "Ranch we source from" }].map(({ val, label }) => (
                <div key={label}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 700, color: "#e8a94d" }}>{val}</div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(240,236,228,0.4)", letterSpacing: "0.06em", textTransform: "uppercase", marginTop: "0.3rem" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
