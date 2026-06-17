import { Instagram, Twitter, Facebook, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ background: "#07070a", borderTop: "1px solid rgba(232,169,77,0.1)", padding: "5rem 6vw 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.5fr", gap: "4rem", marginBottom: "4rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #e8a94d, #c8793a)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 20px rgba(232,169,77,0.3)" }}>
                <span style={{ fontSize: 20 }}>🍔</span>
              </div>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: "#f0ece4" }}>
                Luxe<span style={{ color: "#e8a94d" }}>Burger</span>
              </span>
            </div>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.75, color: "rgba(240,236,228,0.45)", maxWidth: 280, marginBottom: "1.5rem" }}>
              Where obsession meets the plate. Three Michelin-recognized restaurants, one commitment to perfection.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 38, height: 38, borderRadius: "50%", border: "1px solid rgba(232,169,77,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(240,236,228,0.5)", transition: "all 0.25s ease", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,169,77,0.6)"; (e.currentTarget as HTMLElement).style.color = "#e8a94d"; (e.currentTarget as HTMLElement).style.background = "rgba(232,169,77,0.08)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,169,77,0.2)"; (e.currentTarget as HTMLElement).style.color = "rgba(240,236,228,0.5)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Menu links */}
          <div>
            <h4 style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e8a94d", marginBottom: "1.2rem" }}>Menu</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {["Signature Burgers", "Classic Range", "Plant-Based", "Chef's Table", "Sides & Drinks"].map((item) => (
                <li key={item}><a href="#" style={{ color: "rgba(240,236,228,0.5)", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a94d")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,236,228,0.5)")}>{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e8a94d", marginBottom: "1.2rem" }}>Company</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {["Our Story", "Sourcing", "Press", "Careers", "Gift Cards"].map((item) => (
                <li key={item}><a href="#" style={{ color: "rgba(240,236,228,0.5)", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a94d")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,236,228,0.5)")}>{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e8a94d", marginBottom: "1.2rem" }}>Visit Us</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {[
                { Icon: MapPin, text: "41 West 53rd Street, Manhattan, NY 10019" },
                { Icon: Phone, text: "+1 (212) 555-0198" },
                { Icon: Clock, text: "Mon–Sun: 12:00 PM – 11:00 PM" },
              ].map(({ Icon, text }, i) => (
                <div key={i} style={{ display: "flex", gap: "0.7rem", alignItems: "flex-start" }}>
                  <Icon size={15} style={{ color: "#e8a94d", marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontSize: "0.85rem", color: "rgba(240,236,228,0.5)", lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(232,169,77,0.08)", paddingTop: "1.8rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.78rem", color: "rgba(240,236,228,0.25)" }}>
            © 2026 LuxeBurger. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "2rem" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
              <a key={item} href="#" style={{ fontSize: "0.78rem", color: "rgba(240,236,228,0.25)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(240,236,228,0.6)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,236,228,0.25)")}>{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
