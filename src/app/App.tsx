import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { DiferenciaisSection } from "./components/DiferenciaisSection";
import { ServicosSection } from "./components/ServicosSection";
import { MissaoSection } from "./components/MissaoSection";
import { NewsletterSection } from "./components/NewsletterSection";
import { ContatoSection } from "./components/ContatoSection";
import { Footer } from "./components/Footer";

const globalStyles = `
  /* MARKER-MAKE-KIT-INVOKED */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background-color: #0A0A0A;
    color: #F8F8FA;
    font-family: 'Inter', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(139, 92, 246, 0.3); border-radius: 2px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(139, 92, 246, 0.5); }

  ::selection { background: rgba(109, 40, 217, 0.4); color: #F8F8FA; }

  input::placeholder, textarea::placeholder { color: #3B3B52 !important; }

  .hidden-mobile { display: flex !important; }
  .show-mobile { display: none !important; }

  @media (max-width: 768px) {
    .hidden-mobile { display: none !important; }
    .show-mobile { display: flex !important; }
    .hero-grid { grid-template-columns: 1fr !important; }
    .services-grid { grid-template-columns: 1fr !important; }
    .missao-grid { grid-template-columns: 1fr !important; }
    .contato-grid { grid-template-columns: 1fr !important; }
    .footer-grid { grid-template-columns: 1fr !important; }
    .newsletter-form-grid { grid-template-columns: 1fr !important; }
    .form-row { grid-template-columns: 1fr !important; }
  }
`;

export default function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <div style={{ minHeight: "100vh", background: "#0A0A0A" }}>
        <Navbar />
        <main>
          <HeroSection />
          <DiferenciaisSection />
          <ServicosSection />
          <MissaoSection />
<NewsletterSection />
          <ContatoSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
