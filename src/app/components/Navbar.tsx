import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount] = useState(2);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
        background: scrolled ? "rgba(10,10,11,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(232,169,77,0.12)" : "1px solid transparent",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #e8a94d, #c8793a)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 20px rgba(232,169,77,0.4)" }}>
            <span style={{ fontSize: 18 }}>🍔</span>
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: "#f0ece4", letterSpacing: "-0.01em" }}>
            Luxe<span style={{ color: "#e8a94d" }}>Burger</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 }} className="hidden md:flex">
          {["Menu", "Story", "Reservations", "Locations"].map((item) => (
            <li key={item}>
              <a
                href="#"
                style={{ color: "rgba(240,236,228,0.7)", textDecoration: "none", fontSize: "0.9rem", letterSpacing: "0.08em", textTransform: "uppercase", transition: "color 0.2s ease", fontFamily: "var(--font-body)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a94d")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,236,228,0.7)")}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Cart + CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button
            style={{ position: "relative", background: "none", border: "none", cursor: "pointer", color: "#f0ece4", padding: "0.5rem", borderRadius: "0.5rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a94d")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#f0ece4")}
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: 2, right: 2, background: "#e8a94d", color: "#0a0a0b", width: 16, height: 16, borderRadius: "50%", fontSize: "0.65rem", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                {cartCount}
              </span>
            )}
          </button>
          <button
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "#f0ece4", padding: "0.5rem" }}
            className="block md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <a
            href="#menu"
            style={{ background: "linear-gradient(135deg, #e8a94d, #c8793a)", color: "#0a0a0b", padding: "0.55rem 1.4rem", borderRadius: "2rem", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.02em", boxShadow: "0 0 20px rgba(232,169,77,0.3)", transition: "box-shadow 0.3s ease, transform 0.2s ease" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 35px rgba(232,169,77,0.55)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(232,169,77,0.3)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
            className="hidden md:inline-block"
          >
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
}
