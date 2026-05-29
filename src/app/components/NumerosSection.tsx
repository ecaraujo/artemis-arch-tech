import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 50, suffix: "+", label: "Projetos Entregues", description: "Soluções implementadas com sucesso" },
  { value: 20, suffix: "+", label: "Anos de Experiência", description: "Expertise técnica acumulada" },
  { value: 100, suffix: "+", label: "Integrações Implementadas", description: "Sistemas conectados e automatizados" },
  { value: 95, suffix: "%", label: "Satisfação dos Clientes", description: "NPS consistente e elevado" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} style={{
      fontFamily: "'Sora', sans-serif",
      fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
      fontWeight: 700,
      letterSpacing: "-0.03em",
      background: "linear-gradient(135deg, #A78BFA, #8B5CF6)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}>
      {count}{suffix}
    </div>
  );
}

export function NumerosSection() {
  return (
    <section
      style={{
        padding: "7rem 0",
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

      {/* Bottom divider */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: "10%",
        right: "10%",
        height: 1,
        background: "linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent)",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "3rem",
          textAlign: "center",
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
              <CountUp target={stat.value} suffix={stat.suffix} />
              <div style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#F8F8FA",
                letterSpacing: "-0.01em",
              }}>
                {stat.label}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8rem",
                color: "#5B5B78",
              }}>
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
