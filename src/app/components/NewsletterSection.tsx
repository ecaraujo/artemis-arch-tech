import { useState } from "react";
import { Send } from "lucide-react";

export function NewsletterSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) setSubmitted(true);
  };

  const inputStyle = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9375rem",
    color: "#F8F8FA",
    background: "rgba(22, 22, 31, 0.8)",
    border: "1px solid rgba(139, 92, 246, 0.15)",
    borderRadius: 10,
    padding: "0.875rem 1.125rem",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s ease",
  };

  return (
    <section
      style={{
        padding: "8rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top divider */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "10%",
        right: "10%",
        height: 1,
        background: "linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent)",
      }} />

      {/* Ambient */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: "30%",
        width: 600,
        height: 300,
        background: "radial-gradient(ellipse, rgba(109, 40, 217, 0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{
          background: "rgba(17, 17, 24, 0.7)",
          border: "1px solid rgba(139, 92, 246, 0.18)",
          borderRadius: 24,
          padding: "3.5rem",
          backdropFilter: "blur(12px)",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}>
          {/* Corner glows */}
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 200,
            height: 200,
            background: "radial-gradient(ellipse at top left, rgba(109, 40, 217, 0.1) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 200,
            height: 200,
            background: "radial-gradient(ellipse at bottom right, rgba(109, 40, 217, 0.1) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />

          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "rgba(109, 40, 217, 0.1)",
            border: "1px solid rgba(139, 92, 246, 0.2)",
            borderRadius: 100,
            padding: "0.35rem 1rem",
            marginBottom: "1.5rem",
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#8B5CF6" }} />
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8rem",
              color: "#C4B5FD",
              fontWeight: 500,
              letterSpacing: "0.05em",
            }}>
              Newsletter
            </span>
          </div>

          <h2 style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: "clamp(1.625rem, 3vw, 2.25rem)",
            fontWeight: 700,
            color: "#F8F8FA",
            letterSpacing: "-0.025em",
            lineHeight: 1.2,
            marginBottom: "1rem",
          }}>
            Receba insights sobre tecnologia, arquitetura e inteligência artificial.
          </h2>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.9375rem",
            color: "#8B8BA0",
            lineHeight: 1.7,
            marginBottom: "2.5rem",
            maxWidth: 500,
            margin: "0 auto 2.5rem",
          }}>
            Conteúdos exclusivos sobre inovação, transformação digital e tendências que impactam negócios.
          </p>

          {submitted ? (
            <div style={{
              background: "rgba(109, 40, 217, 0.12)",
              border: "1px solid rgba(139, 92, 246, 0.25)",
              borderRadius: 12,
              padding: "1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.75rem",
            }}>
              <div style={{ width: 32, height: 32, background: "rgba(139, 92, 246, 0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8L6.5 11.5L13 5" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", color: "#C4B5FD" }}>
                Obrigado! Você receberá nossos conteúdos em breve.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="newsletter-form-grid">
                <input
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.15)")}
                />
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.15)")}
                />
              </div>
              <button
                type="submit"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  color: "#ffffff",
                  background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                  border: "none",
                  padding: "0.9375rem 2rem",
                  borderRadius: 10,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  transition: "all 0.2s ease",
                  boxShadow: "0 0 24px rgba(139, 92, 246, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 0 36px rgba(139, 92, 246, 0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 0 24px rgba(139, 92, 246, 0.3)";
                }}
              >
                <Send size={16} />
                Quero Receber Novidades
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
