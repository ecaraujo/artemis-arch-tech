import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ArtemisIcon } from "./ArtemisLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Serviços", href: "#servicos" },
    { label: "Soluções", href: "#diferenciais" },
    { label: "Sobre", href: "#missao" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(10, 10, 10, 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(139, 92, 246, 0.12)" : "1px solid transparent",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          {/* Logo */}
          <a href="#home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <ArtemisIcon size={36} />
            <span style={{
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700,
              fontSize: "1.1rem",
              color: "#F8F8FA",
              letterSpacing: "-0.02em",
            }}>
              Artemis ArchTech
            </span>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden-mobile">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 400,
                  color: "#8B8BA0",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F8F8FA")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#8B8BA0")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <a
              href="#contato"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "#ffffff",
                textDecoration: "none",
                background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                padding: "0.5rem 1.25rem",
                borderRadius: 8,
                transition: "opacity 0.2s ease, transform 0.2s ease",
                boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.9";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "translateY(0)";
              }}
              className="hidden-mobile"
            >
              Fale Conosco
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                color: "#F8F8FA",
                cursor: "pointer",
                padding: 4,
              }}
              className="show-mobile"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: "rgba(10, 10, 10, 0.97)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(139, 92, 246, 0.15)",
          padding: "1.5rem 2rem",
        }}>
          <nav style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 400,
                  color: "#8B8BA0",
                  textDecoration: "none",
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "#ffffff",
                textDecoration: "none",
                background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                padding: "0.75rem 1.25rem",
                borderRadius: 8,
                textAlign: "center",
                marginTop: "0.5rem",
              }}
            >
              Fale Conosco
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
