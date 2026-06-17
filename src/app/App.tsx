import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { MenuSection } from "./components/MenuSection";
import { SplineSection } from "./components/SplineSection";
import { StorySection } from "./components/StorySection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    /* MARKER-MAKE-KIT-INVOKED */
    <div className="dark" style={{ minHeight: "100vh", background: "#0a0a0b", fontFamily: "var(--font-body)" }}>
      <Navbar />
      <HeroSection />
      <MenuSection />
      <SplineSection />
      <StorySection />
      <ReservationSection />
      <Footer />
    </div>
  );
}

function ReservationSection() {
  return (
    <section style={{ padding: "8rem 6vw", background: "linear-gradient(135deg, #0a0a0b 0%, #0f0d0a 50%, #0a0a0b 100%)", position: "relative", overflow: "hidden" }}>
      {/* Large ambient glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 500, background: "radial-gradient(ellipse, rgba(232,169,77,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#e8a94d", marginBottom: "1rem" }}>
          — Secure Your Table —
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 5vw, 3.6rem)", fontWeight: 900, color: "#f0ece4", lineHeight: 1.1, marginBottom: "1.4rem" }}>
          Reserve an<br /><em style={{ color: "#e8a94d", fontStyle: "italic" }}>Experience</em>
        </h2>
        <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(240,236,228,0.55)", marginBottom: "2.5rem" }}>
          Tables fill weeks in advance. Secure yours and we'll take care of everything else.
        </p>

        {/* Glassmorphism form */}
        <div style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(232,169,77,0.15)",
          borderRadius: "1.5rem",
          padding: "2.5rem",
          boxShadow: "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            {[{ placeholder: "Full Name", type: "text" }, { placeholder: "Email Address", type: "email" }].map(({ placeholder, type }) => (
              <input
                key={placeholder}
                type={type}
                placeholder={placeholder}
                style={{
                  width: "100%",
                  padding: "0.85rem 1.1rem",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(232,169,77,0.15)",
                  borderRadius: "0.75rem",
                  color: "#f0ece4",
                  fontSize: "0.9rem",
                  outline: "none",
                  transition: "border-color 0.2s",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(232,169,77,0.45)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(232,169,77,0.15)")}
              />
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            {[{ placeholder: "Date", type: "date" }, { placeholder: "Time", type: "time" }].map(({ placeholder, type }) => (
              <input
                key={placeholder}
                type={type}
                placeholder={placeholder}
                style={{
                  width: "100%",
                  padding: "0.85rem 1.1rem",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(232,169,77,0.15)",
                  borderRadius: "0.75rem",
                  color: "#f0ece4",
                  fontSize: "0.9rem",
                  outline: "none",
                  transition: "border-color 0.2s",
                  boxSizing: "border-box",
                  colorScheme: "dark",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(232,169,77,0.45)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(232,169,77,0.15)")}
              />
            ))}
          </div>
          <select style={{
            width: "100%",
            padding: "0.85rem 1.1rem",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(232,169,77,0.15)",
            borderRadius: "0.75rem",
            color: "#f0ece4",
            fontSize: "0.9rem",
            outline: "none",
            marginBottom: "1.5rem",
            appearance: "none",
            cursor: "pointer",
            colorScheme: "dark",
          }}>
            <option value="">Number of Guests</option>
            {[1, 2, 3, 4, 5, 6, "7+"].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
            ))}
          </select>
          <button
            style={{
              width: "100%",
              padding: "1rem",
              background: "linear-gradient(135deg, #e8a94d, #c8793a)",
              color: "#0a0a0b",
              border: "none",
              borderRadius: "0.75rem",
              fontSize: "0.95rem",
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "0.05em",
              boxShadow: "0 0 30px rgba(232,169,77,0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 50px rgba(232,169,77,0.55)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(232,169,77,0.3)";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            Confirm Reservation
          </button>
        </div>
      </div>
    </section>
  );
}
