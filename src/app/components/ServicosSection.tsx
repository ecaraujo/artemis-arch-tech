import { useState } from "react";
import { RefreshCw, Brain, Code2, Workflow, Shield, Wrench, ChevronRight } from "lucide-react";

const services = [
  {
    icon: RefreshCw,
    title: "Modernização de Aplicações",
    description:
      "Transformamos sistemas legados em plataformas modernas, escaláveis e preparadas para crescimento.",
    items: [
      "Migração para cloud",
      "Reestruturação arquitetural",
      "Microsserviços",
      "APIs modernas",
      "Frontend e Backend",
    ],
  },
  {
    icon: Brain,
    title: "Inteligência Artificial",
    description: "Incorpore IA aos seus produtos e processos com soluções robustas e orientadas a resultado.",
    items: [
      "Assistentes corporativos",
      "IA generativa",
      "Automação inteligente",
      "Busca semântica",
      "Insights e recomendações",
    ],
  },
  {
    icon: Code2,
    title: "Desenvolvimento de Software",
    description: "Construção de soluções digitais sob medida, com qualidade e performance para qualquer escala.",
    items: [
      "Portais",
      "Aplicativos",
      "Sistemas corporativos",
      "Plataformas SaaS",
      "Integrações",
    ],
  },
  {
    icon: Workflow,
    title: "Automação de Processos",
    description: "Reduza atividades manuais e aumente produtividade com automação inteligente de ponta a ponta.",
    items: [
      "RPA",
      "Workflows",
      "Processos internos",
      "Integração entre sistemas",
      "Automação documental",
    ],
  },
  {
    icon: Shield,
    title: "DevSecOps",
    description: "Velocidade com governança. Entregue software com segurança, rastreabilidade e confiabilidade.",
    items: [
      "CI/CD",
      "Infraestrutura como código",
      "Observabilidade",
      "Segurança integrada",
      "Deploy automatizado",
    ],
  },
  {
    icon: Wrench,
    title: "Sustentação e Evolução",
    description: "Operação contínua para ambientes críticos com monitoramento, performance e governança técnica.",
    items: [
      "Monitoramento",
      "Correções",
      "Melhorias evolutivas",
      "Performance",
      "Governança técnica",
    ],
  },
];

export function ServicosSection() {
  const [active, setActive] = useState(0);
  const service = services[active];
  const Icon = service.icon;

  return (
    <section
      id="servicos"
      style={{
        padding: "8rem 0",
        position: "relative",
        background: "rgba(13, 13, 21, 0.5)",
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

      {/* Ambient glow */}
      <div style={{
        position: "absolute",
        top: "30%",
        right: "-10%",
        width: 600,
        height: 600,
        background: "radial-gradient(ellipse, rgba(109, 40, 217, 0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: "#8B5CF6",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}>
            Especialidades
          </div>
          <h2 style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            fontWeight: 700,
            color: "#F8F8FA",
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
          }}>
            Nossas Especialidades
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: "3rem",
          alignItems: "start",
        }} className="services-grid">
          {/* Left: service list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {services.map((s, i) => {
              const SIcon = s.icon;
              const isActive = i === active;
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    background: isActive
                      ? "rgba(109, 40, 217, 0.12)"
                      : "transparent",
                    border: isActive
                      ? "1px solid rgba(139, 92, 246, 0.25)"
                      : "1px solid transparent",
                    borderRadius: 12,
                    padding: "1rem 1.25rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    textAlign: "left",
                    transition: "all 0.2s ease",
                    width: "100%",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "rgba(109, 40, 217, 0.06)";
                      e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.1)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.borderColor = "transparent";
                    }
                  }}
                >
                  <div style={{
                    width: 36,
                    height: 36,
                    background: isActive
                      ? "linear-gradient(135deg, rgba(109, 40, 217, 0.4), rgba(139, 92, 246, 0.2))"
                      : "rgba(139, 92, 246, 0.05)",
                    border: `1px solid ${isActive ? "rgba(139, 92, 246, 0.4)" : "rgba(139, 92, 246, 0.1)"}`,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <SIcon size={16} color={isActive ? "#A78BFA" : "#5B5B78"} strokeWidth={1.5} />
                  </div>
                  <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.9375rem",
                    fontWeight: isActive ? 500 : 400,
                    color: isActive ? "#F8F8FA" : "#8B8BA0",
                    transition: "color 0.2s ease",
                  }}>
                    {s.title}
                  </span>
                  {isActive && (
                    <ChevronRight size={16} color="#8B5CF6" style={{ marginLeft: "auto" }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: detail panel */}
          <div style={{
            background: "rgba(17, 17, 24, 0.7)",
            border: "1px solid rgba(139, 92, 246, 0.18)",
            borderRadius: 20,
            padding: "2.5rem",
            position: "relative",
            overflow: "hidden",
            backdropFilter: "blur(10px)",
          }}>
            <div style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 200,
              height: 200,
              background: "radial-gradient(ellipse at top right, rgba(109, 40, 217, 0.12) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />

            <div style={{
              width: 56,
              height: 56,
              background: "linear-gradient(135deg, rgba(109, 40, 217, 0.3), rgba(139, 92, 246, 0.15))",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1.5rem",
            }}>
              <Icon size={26} color="#A78BFA" strokeWidth={1.5} />
            </div>

            <h3 style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "1.375rem",
              fontWeight: 600,
              color: "#F8F8FA",
              letterSpacing: "-0.02em",
              marginBottom: "0.875rem",
            }}>
              {service.title}
            </h3>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.9375rem",
              color: "#8B8BA0",
              lineHeight: 1.7,
              marginBottom: "2rem",
            }}>
              {service.description}
            </p>

            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.625rem",
            }}>
              {service.items.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.9rem",
                    color: "#C4B5FD",
                  }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contato"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                marginTop: "2rem",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "#8B5CF6",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#A78BFA")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8B5CF6")}
            >
              Solicitar proposta
              <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
