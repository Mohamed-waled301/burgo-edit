import { useState } from "react";
import { GlassCard } from "./GlassCard";

const MENU_ITEMS = [
  {
    name: "The Obsidian",
    price: "$34",
    description: "200g Wagyu A5, black truffle aioli, aged gruyère, caramelized shallots, brioche noir.",
    badge: "Signature",
    calories: "890",
    imageSrc: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop&auto=format",
    accentColor: "#e8a94d",
  },
  {
    name: "Golden Flame",
    price: "$28",
    description: "180g prime chuck blend, ghost pepper jam, habanero cheddar, smoked bacon, pickled jalapeños.",
    badge: "Spicy",
    calories: "820",
    imageSrc: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop&auto=format",
    accentColor: "#c8793a",
  },
  {
    name: "The Classique",
    price: "$22",
    description: "160g dry-aged beef, sharp cheddar, iceberg, heirloom tomato, house secret sauce.",
    calories: "720",
    imageSrc: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&h=400&fit=crop&auto=format",
    accentColor: "#e8a94d",
  },
  {
    name: "Umami Cloud",
    price: "$26",
    description: "Plant-based wagyu blend, miso-glazed mushrooms, pickled daikon, wasabi mayo, sesame brioche.",
    badge: "Plant-Based",
    calories: "650",
    imageSrc: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&h=400&fit=crop&auto=format",
    accentColor: "#6a9e6a",
  },
  {
    name: "Noir Royale",
    price: "$38",
    description: "Double Wagyu, foie gras torchon, black garlic, aged comté, saffron brioche.",
    badge: "Chef's Table",
    calories: "1040",
    imageSrc: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&h=400&fit=crop&auto=format",
    accentColor: "#e8a94d",
  },
  {
    name: "The Tokyo",
    price: "$30",
    description: "Teriyaki Wagyu, tonkatsu sauce, Japanese mayo, crispy shallots, nori butter brioche.",
    calories: "780",
    imageSrc: "https://images.unsplash.com/photo-1615361200141-f45040f367be?w=600&h=400&fit=crop&auto=format",
    accentColor: "#a0b4c8",
  },
];

const CATEGORIES = ["All", "Signature", "Classic", "Plant-Based", "Chef's Table"];

function CategoryTabs({ active, onSelect }: { active: string; onSelect: (c: string) => void }) {
  return (
    <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          style={{
            padding: "0.5rem 1.3rem",
            borderRadius: "2rem",
            border: active === cat ? "1px solid #e8a94d" : "1px solid rgba(255,255,255,0.1)",
            background: active === cat ? "rgba(232,169,77,0.12)" : "transparent",
            color: active === cat ? "#e8a94d" : "rgba(240,236,228,0.5)",
            fontSize: "0.82rem",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.25s ease",
            letterSpacing: "0.04em",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.badge === activeCategory);

  return (
    <section id="menu" style={{ padding: "8rem 6vw 6rem", background: "linear-gradient(to bottom, #0a0a0b 0%, #0d0d12 100%)", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: 1, background: "linear-gradient(to right, transparent, rgba(232,169,77,0.3), transparent)" }} />
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#e8a94d", marginBottom: "1rem" }}>
            — Culinary Creations —
          </p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 900, color: "#f0ece4", lineHeight: 1.1, marginBottom: "1rem" }}>
            The <em style={{ color: "#e8a94d", fontStyle: "italic" }}>Menu</em>
          </h2>
          <p style={{ fontSize: "1rem", color: "rgba(240,236,228,0.55)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Every burger a composition. Every ingredient a deliberate act.
          </p>
        </div>

        <CategoryTabs active={activeCategory} onSelect={setActiveCategory} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem", marginTop: "2.5rem" }}>
          {(filtered.length > 0 ? filtered : MENU_ITEMS).map((item) => (
            <GlassCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
