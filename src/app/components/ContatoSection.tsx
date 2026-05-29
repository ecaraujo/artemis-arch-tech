import { useState } from "react";
import { MapPin, Mail, ArrowRight } from "lucide-react";

export function ContatoSection() {
  const [form, setForm] = useState({ nome: "", empresa: "", email: "", telefone: "", mensagem: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.nome && form.email && form.mensagem) setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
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
    boxSizing: "border-box",
  };

  return (
    <section
      id="contato"
      style={{
        padding: "8rem 0",
        position: "relative",
        overflow: "hidden",
        background: "rgba(13, 13, 21, 0.4)",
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
        top: "20%",
        left: "-10%",
        width: 500,
        height: 500,
        background: "radial-gradient(ellipse, rgba(109, 40, 217, 0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "5rem",
          alignItems: "start",
        }} className="contato-grid">
          {/* Left */}
          <div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 500,
              color: "#8B5CF6",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}>
              Contato
            </div>
            <h2 style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "clamp(1.875rem, 3vw, 2.75rem)",
              fontWeight: 700,
              color: "#F8F8FA",
              letterSpacing: "-0.025em",
              lineHeight: 1.15,
              marginBottom: "1.25rem",
            }}>
              Vamos conversar sobre seu próximo desafio.
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "#8B8BA0",
              lineHeight: 1.7,
              marginBottom: "3rem",
            }}>
              Conte-nos seus objetivos e retornaremos com uma proposta personalizada.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{
                  width: 40,
                  height: 40,
                  background: "rgba(109, 40, 217, 0.12)",
                  border: "1px solid rgba(139, 92, 246, 0.2)",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Mail size={18} color="#8B5CF6" strokeWidth={1.5} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#5B5B78", marginBottom: 2 }}>E-mail</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", color: "#C4B5FD" }}>contato@artemisarchtech.com.br</div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{
                  width: 40,
                  height: 40,
                  background: "rgba(109, 40, 217, 0.12)",
                  border: "1px solid rgba(139, 92, 246, 0.2)",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <MapPin size={18} color="#8B5CF6" strokeWidth={1.5} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#5B5B78", marginBottom: 2 }}>Localização</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", color: "#C4B5FD" }}>São Paulo, Brasil — Remoto</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div style={{
            background: "rgba(17, 17, 24, 0.7)",
            border: "1px solid rgba(139, 92, 246, 0.18)",
            borderRadius: 20,
            padding: "2.5rem",
            backdropFilter: "blur(12px)",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 200,
              height: 200,
              background: "radial-gradient(ellipse at top right, rgba(109, 40, 217, 0.1) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />

            {submitted ? (
              <div style={{
                textAlign: "center",
                padding: "3rem 0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
              }}>
                <div style={{
                  width: 64,
                  height: 64,
                  background: "rgba(109, 40, 217, 0.15)",
                  border: "1px solid rgba(139, 92, 246, 0.3)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14L11.5 19.5L22 9" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: "1.25rem", fontWeight: 600, color: "#F8F8FA" }}>
                  Mensagem recebida!
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", color: "#8B8BA0", maxWidth: 320 }}>
                  Em breve nossa equipe entrará em contato com uma proposta personalizada.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#5B5B78", display: "block", marginBottom: "0.5rem" }}>Nome *</label>
                    <input
                      type="text"
                      placeholder="Seu nome completo"
                      value={form.nome}
                      onChange={(e) => setForm({ ...form, nome: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.15)")}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#5B5B78", display: "block", marginBottom: "0.5rem" }}>Empresa</label>
                    <input
                      type="text"
                      placeholder="Nome da empresa"
                      value={form.empresa}
                      onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.15)")}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#5B5B78", display: "block", marginBottom: "0.5rem" }}>E-mail *</label>
                    <input
                      type="email"
                      placeholder="seu@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.15)")}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#5B5B78", display: "block", marginBottom: "0.5rem" }}>Telefone</label>
                    <input
                      type="tel"
                      placeholder="+55 (11) 00000-0000"
                      value={form.telefone}
                      onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.15)")}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#5B5B78", display: "block", marginBottom: "0.5rem" }}>Mensagem *</label>
                  <textarea
                    placeholder="Descreva seu desafio ou objetivo..."
                    value={form.mensagem}
                    onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                    rows={4}
                    style={{
                      ...inputStyle,
                      resize: "vertical",
                      minHeight: 100,
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.15)")}
                    required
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
                    marginTop: "0.25rem",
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
                  Solicitar Contato
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
