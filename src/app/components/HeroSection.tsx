import { useEffect, useRef } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

function AbstractTechIllustration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId: number;
    let nodes: { x: number; y: number; vx: number; vy: number; r: number; label: string }[] = [];
    let W = 0;
    let H = 0;
    let ctx: CanvasRenderingContext2D | null = null;
    let frame = 0;

    function init() {
      if (!canvas) return;
      ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      if (W === 0 || H === 0) return;

      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      nodes = [
        { x: W * 0.5, y: H * 0.15, vx: 0.15, vy: 0.08, r: 4, label: "API" },
        { x: W * 0.75, y: H * 0.3, vx: -0.12, vy: 0.1, r: 6, label: "Cloud" },
        { x: W * 0.85, y: H * 0.55, vx: -0.1, vy: -0.12, r: 3, label: "ML" },
        { x: W * 0.65, y: H * 0.75, vx: 0.08, vy: -0.15, r: 5, label: "Data" },
        { x: W * 0.35, y: H * 0.8, vx: 0.12, vy: -0.08, r: 4, label: "Events" },
        { x: W * 0.15, y: H * 0.6, vx: 0.1, vy: 0.12, r: 5, label: "Auth" },
        { x: W * 0.2, y: H * 0.35, vx: -0.08, vy: -0.1, r: 3, label: "Cache" },
        { x: W * 0.45, y: H * 0.48, vx: 0.05, vy: 0.05, r: 7, label: "Core" },
        { x: W * 0.6, y: H * 0.25, vx: -0.1, vy: 0.08, r: 3, label: "AI" },
        { x: W * 0.3, y: H * 0.55, vx: 0.12, vy: -0.06, r: 4, label: "Queue" },
      ];

      cancelAnimationFrame(animId);
      frame = 0;
      animId = requestAnimationFrame(draw);
    }

    function draw() {
      if (!ctx || W === 0 || H === 0) return;
      ctx.clearRect(0, 0, W, H);

      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < W * 0.45) {
            const alpha = (1 - dist / (W * 0.45)) * 0.25;
            const pulse = Math.sin(frame * 0.02 + i * 0.5) * 0.5 + 0.5;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
            grad.addColorStop(0, `rgba(109, 40, 217, ${alpha * pulse})`);
            grad.addColorStop(0.5, `rgba(139, 92, 246, ${alpha})`);
            grad.addColorStop(1, `rgba(167, 139, 250, ${alpha * pulse})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Data flow particles
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < W * 0.4) {
            const t = ((frame * 0.008 + i * 0.3) % 1);
            const px = nodes[i].x + (nodes[j].x - nodes[i].x) * t;
            const py = nodes[i].y + (nodes[j].y - nodes[i].y) * t;
            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(167, 139, 250, ${0.6 - t * 0.4})`;
            ctx.fill();
          }
        }
      }

      // Nodes
      nodes.forEach((n, i) => {
        const pulse = Math.sin(frame * 0.03 + i) * 0.3 + 0.7;

        // Glow
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 4);
        glow.addColorStop(0, `rgba(139, 92, 246, ${0.3 * pulse})`);
        glow.addColorStop(1, "rgba(139, 92, 246, 0)");
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Node ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(139, 92, 246, ${0.4 * pulse})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Node core
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        const coreGrad = ctx.createRadialGradient(n.x - n.r * 0.3, n.y - n.r * 0.3, 0, n.x, n.y, n.r);
        coreGrad.addColorStop(0, "#A78BFA");
        coreGrad.addColorStop(1, "#6D28D9");
        ctx.fillStyle = coreGrad;
        ctx.fill();

        // Label
        ctx.fillStyle = `rgba(196, 181, 253, ${0.55 * pulse})`;
        ctx.font = `${500} 13px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y + n.r + 12);
      });

      // Move nodes
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 10 || n.x > W - 10) n.vx *= -1;
        if (n.y < 10 || n.y > H - 10) n.vy *= -1;
      });

      frame++;
      animId = requestAnimationFrame(draw);
    }

    const observer = new ResizeObserver(() => { init(); });
    observer.observe(canvas);
    init();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "100%", opacity: 0.9 }}
    />
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 120,
        paddingBottom: 80,
      }}
    >
      {/* Background gradients */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(109, 40, 217, 0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        top: "20%",
        left: "-10%",
        width: "40%",
        height: "60%",
        background: "radial-gradient(ellipse, rgba(109, 40, 217, 0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Grid lines */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.04) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", width: "100%", position: "relative" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }} className="hero-grid">
          {/* Left: text */}
          <div>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(109, 40, 217, 0.1)",
              border: "1px solid rgba(139, 92, 246, 0.25)",
              borderRadius: 100,
              padding: "0.35rem 1rem",
              marginBottom: "2rem",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#8B5CF6" }} />
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8rem",
                color: "#C4B5FD",
                fontWeight: 500,
                letterSpacing: "0.05em",
              }}>
                Consultoria Tecnológica Premium
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#F8F8FA",
              letterSpacing: "-0.03em",
              marginBottom: "1.5rem",
            }}>
              <span style={{
                background: "linear-gradient(90deg, #FFFFFF 0%, #C4B5FD 40%, #8B5CF6 70%, #6D28D9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Transformamos tecnologia em vantagem competitiva.
              </span>
            </h1>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "#8B8BA0",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: 520,
            }}>
              Arquitetura, desenvolvimento, inteligência artificial e automação para empresas que precisam evoluir com velocidade, segurança e escala.
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a
                href="#contato"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  color: "#ffffff",
                  textDecoration: "none",
                  background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                  padding: "0.8125rem 1.75rem",
                  borderRadius: 10,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  transition: "all 0.2s ease",
                  boxShadow: "0 0 30px rgba(139, 92, 246, 0.35), 0 4px 15px rgba(0,0,0,0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 0 40px rgba(139, 92, 246, 0.5), 0 8px 20px rgba(0,0,0,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 0 30px rgba(139, 92, 246, 0.35), 0 4px 15px rgba(0,0,0,0.3)";
                }}
              >
                Fale Conosco
                <ArrowRight size={16} />
              </a>

              <a
                href="#servicos"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  color: "#C4B5FD",
                  textDecoration: "none",
                  background: "rgba(139, 92, 246, 0.08)",
                  border: "1px solid rgba(139, 92, 246, 0.25)",
                  padding: "0.8125rem 1.75rem",
                  borderRadius: 10,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(139, 92, 246, 0.15)";
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(139, 92, 246, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.25)";
                }}
              >
                Conhecer Serviços
                <ChevronRight size={16} />
              </a>
            </div>
          </div>

          {/* Right: illustration */}
          <div style={{
            height: 480,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <div style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at center, rgba(109, 40, 217, 0.15) 0%, transparent 70%)",
              borderRadius: 24,
            }} />
            <div style={{
              width: "100%",
              height: "100%",
              border: "1px solid rgba(139, 92, 246, 0.12)",
              borderRadius: 24,
              overflow: "hidden",
              background: "rgba(17, 17, 24, 0.4)",
              backdropFilter: "blur(10px)",
            }}>
              <AbstractTechIllustration />
            </div>

            {/* Floating badges */}
            <div style={{
              position: "absolute",
              top: 24,
              left: -20,
              background: "rgba(17, 17, 24, 0.9)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(139, 92, 246, 0.2)",
              borderRadius: 12,
              padding: "0.75rem 1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22D3EE", boxShadow: "0 0 8px #22D3EE" }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#C4B5FD", fontWeight: 500 }}>
                Sistemas Integrados
              </span>
            </div>

            <div style={{
              position: "absolute",
              bottom: 32,
              right: -16,
              background: "rgba(17, 17, 24, 0.9)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(139, 92, 246, 0.2)",
              borderRadius: 12,
              padding: "0.75rem 1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#8B5CF6", boxShadow: "0 0 8px #8B5CF6" }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#C4B5FD", fontWeight: 500 }}>
                IA em Produção
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
