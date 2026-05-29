export function MissaoSection() {
  return (
    <section
      id="missao"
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
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 800,
        height: 400,
        background: "radial-gradient(ellipse, rgba(109, 40, 217, 0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
        }} className="missao-grid">
          {/* Left: decorative element */}
          <div style={{ position: "relative" }}>
            <div style={{
              background: "rgba(17, 17, 24, 0.6)",
              border: "1px solid rgba(139, 92, 246, 0.15)",
              borderRadius: 20,
              padding: "2.5rem",
              backdropFilter: "blur(10px)",
            }}>
              {/* Abstract architecture diagram */}
              <svg viewBox="0 0 400 280" fill="none" style={{ width: "100%", height: "auto", opacity: 0.8 }}>
                {/* Grid */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(139,92,246,0.08)" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="280" fill="url(#grid)" />

                {/* Architecture boxes */}
                <rect x="20" y="20" width="100" height="50" rx="8" fill="rgba(109,40,217,0.12)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
                <text x="70" y="41" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontFamily="Inter">Frontend</text>
                <text x="70" y="56" textAnchor="middle" fill="#8B8BA0" fontSize="8" fontFamily="Inter">React / Next</text>

                <rect x="150" y="20" width="100" height="50" rx="8" fill="rgba(109,40,217,0.12)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
                <text x="200" y="41" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontFamily="Inter">API Gateway</text>
                <text x="200" y="56" textAnchor="middle" fill="#8B8BA0" fontSize="8" fontFamily="Inter">REST / GraphQL</text>

                <rect x="280" y="20" width="100" height="50" rx="8" fill="rgba(109,40,217,0.12)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
                <text x="330" y="41" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontFamily="Inter">Microservices</text>
                <text x="330" y="56" textAnchor="middle" fill="#8B8BA0" fontSize="8" fontFamily="Inter">Node / Python</text>

                {/* Middle row */}
                <rect x="20" y="115" width="100" height="50" rx="8" fill="rgba(109,40,217,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
                <text x="70" y="136" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontFamily="Inter">Auth</text>
                <text x="70" y="151" textAnchor="middle" fill="#8B8BA0" fontSize="8" fontFamily="Inter">OAuth / JWT</text>

                <rect x="150" y="115" width="100" height="50" rx="8" fill="rgba(139,92,246,0.2)" stroke="rgba(139,92,246,0.5)" strokeWidth="1"/>
                <text x="200" y="136" textAnchor="middle" fill="#A78BFA" fontSize="10" fontFamily="Inter" fontWeight="600">AI Engine</text>
                <text x="200" y="151" textAnchor="middle" fill="#C4B5FD" fontSize="8" fontFamily="Inter">LLM / RAG</text>

                <rect x="280" y="115" width="100" height="50" rx="8" fill="rgba(109,40,217,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
                <text x="330" y="136" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontFamily="Inter">Event Bus</text>
                <text x="330" y="151" textAnchor="middle" fill="#8B8BA0" fontSize="8" fontFamily="Inter">Kafka / NATS</text>

                {/* Bottom */}
                <rect x="85" y="210" width="100" height="50" rx="8" fill="rgba(109,40,217,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
                <text x="135" y="231" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontFamily="Inter">Database</text>
                <text x="135" y="246" textAnchor="middle" fill="#8B8BA0" fontSize="8" fontFamily="Inter">Postgres / Redis</text>

                <rect x="215" y="210" width="100" height="50" rx="8" fill="rgba(109,40,217,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
                <text x="265" y="231" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontFamily="Inter">Observability</text>
                <text x="265" y="246" textAnchor="middle" fill="#8B8BA0" fontSize="8" fontFamily="Inter">Logs / Metrics</text>

                {/* Connections */}
                <line x1="120" y1="45" x2="150" y2="45" stroke="rgba(139,92,246,0.3)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="250" y1="45" x2="280" y2="45" stroke="rgba(139,92,246,0.3)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="70" y1="70" x2="70" y2="115" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="200" y1="70" x2="200" y2="115" stroke="rgba(139,92,246,0.4)" strokeWidth="1"/>
                <line x1="330" y1="70" x2="330" y2="115" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="120" y1="140" x2="150" y2="140" stroke="rgba(139,92,246,0.3)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="250" y1="140" x2="280" y2="140" stroke="rgba(139,92,246,0.3)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="135" y1="165" x2="135" y2="210" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="265" y1="165" x2="265" y2="210" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="4 2"/>
                <line x1="200" y1="165" x2="200" y2="235" x2="215" y2="235" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="4 2"/>
              </svg>
            </div>
          </div>

          {/* Right: text */}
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
              Nossa Missão
            </div>

            <h2 style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "clamp(1.875rem, 3vw, 2.625rem)",
              fontWeight: 700,
              color: "#F8F8FA",
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
              marginBottom: "1.75rem",
            }}>
              Nossa Missão
            </h2>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.0625rem",
              color: "#8B8BA0",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
            }}>
              Acreditamos que tecnologia deve impulsionar negócios, simplificar operações e criar novas oportunidades. Nossa missão é transformar complexidade em inovação, entregando soluções que conectam estratégia, tecnologia e resultados.
            </p>

            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}>
              {[
                "Estratégia alinhada ao negócio",
                "Tecnologia sem complexidade desnecessária",
                "Entrega com qualidade e velocidade",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{
                    width: 28,
                    height: 28,
                    background: "rgba(109, 40, 217, 0.15)",
                    border: "1px solid rgba(139, 92, 246, 0.25)",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.9375rem",
                    color: "#C4B5FD",
                  }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
