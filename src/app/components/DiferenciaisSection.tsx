import { Target, TrendingUp, Users, Zap } from "lucide-react";

const cards = [
  {
    icon: Target,
    title: "Arquitetura Estratégica",
    description:
      "Conectamos tecnologia, processos e objetivos de negócio para construir ambientes preparados para o futuro.",
  },
  {
    icon: TrendingUp,
    title: "Entrega Orientada a Valor",
    description:
      "Projetos focados em resultado real, redução de custos e geração de receita — sem desperdício de recursos.",
  },
  {
    icon: Users,
    title: "Especialistas Multidisciplinares",
    description:
      "Arquitetura, desenvolvimento, cloud, dados, segurança e inteligência artificial em uma única equipe coesa.",
  },
  {
    icon: Zap,
    title: "Aceleração Digital",
    description:
      "Reduza o tempo entre a ideia e a entrega utilizando práticas modernas, automação e metodologias ágeis.",
  },
];

export function DiferenciaisSection() {
  return (
    <section
      id="diferenciais"
      style={{
        padding: "8rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Divider top */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "10%",
        right: "10%",
        height: 1,
        background: "linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent)",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <div style={{
            display: "inline-block",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: "#8B5CF6",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}>
            Diferenciais
          </div>
          <h2 style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            fontWeight: 700,
            color: "#F8F8FA",
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
          }}>
            Muito além de consultoria.
          </h2>
        </div>

        {/* Cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}>
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                style={{
                  background: "rgba(17, 17, 24, 0.6)",
                  border: "1px solid rgba(139, 92, 246, 0.12)",
                  borderRadius: 16,
                  padding: "2rem",
                  transition: "all 0.25s ease",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.35)";
                  e.currentTarget.style.background = "rgba(22, 22, 31, 0.8)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.12)";
                  e.currentTarget.style.background = "rgba(17, 17, 24, 0.6)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Gradient corner */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 120,
                  height: 120,
                  background: "radial-gradient(ellipse at top right, rgba(109, 40, 217, 0.1) 0%, transparent 70%)",
                  pointerEvents: "none",
                }} />

                <div style={{
                  width: 44,
                  height: 44,
                  background: "linear-gradient(135deg, rgba(109, 40, 217, 0.2), rgba(139, 92, 246, 0.1))",
                  border: "1px solid rgba(139, 92, 246, 0.25)",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.5rem",
                }}>
                  <Icon size={20} color="#8B5CF6" strokeWidth={1.5} />
                </div>

                <h3 style={{
                  fontFamily: "'Sora', sans-serif",
                  fontSize: "1.0625rem",
                  fontWeight: 600,
                  color: "#F8F8FA",
                  marginBottom: "0.75rem",
                  letterSpacing: "-0.01em",
                }}>
                  {card.title}
                </h3>

                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.9rem",
                  color: "#8B8BA0",
                  lineHeight: 1.7,
                }}>
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
