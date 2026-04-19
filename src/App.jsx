import { useState } from "react";
import { Comunidad } from "./views/Comunidad";
import { Informe } from "./views/Informe";
import "./App.css";

const PAGES = ["Inicio", "Comunidad", "Informe"];

function Navbar({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => setPage("Inicio")}>
        <span>🌊</span>
        <span className="nav-logo-text">ESTRECHO DE <strong>ORMUZ</strong></span>
      </div>
      <div className="nav-links">
        {PAGES.map((p) => (
          <button key={p} className={`nav-link ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>
            {p}
          </button>
        ))}
      </div>
      <button className="nav-burger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>
      {menuOpen && (
        <div className="nav-mobile-menu">
          {PAGES.map((p) => (
            <button key={p} className={`nav-mobile-link ${page === p ? "active" : ""}`}
              onClick={() => { setPage(p); setMenuOpen(false); }}>
              {p}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

function HomePage() {
  return (
    <div className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tag">GEOPOLÍTICA · ENERGÍA · TRANSPORTE MARÍTIMO</p>
        <h1 className="hero-title">Estrecho de Ormuz</h1>
        <p className="hero-subtitle">
          El punto más estratégico del mundo — por donde pasa el 20% del petróleo global.
        </p>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num">20%</span><span className="stat-label">del petróleo mundial</span></div>
          <div className="stat"><span className="stat-num">33km</span><span className="stat-label">de ancho mínimo</span></div>
          <div className="stat"><span className="stat-num">21</span><span className="stat-label">buques por día</span></div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("Inicio");
  return (
    <div className="app">
      <Navbar page={page} setPage={setPage} />
      {page === "Inicio" && <HomePage />}
      {page === "Comunidad" && <Comunidad />}
      {page === "Informe" && <Informe />}
      <footer className="footer">
        🌊 Estrecho de Ormuz · Proyecto Educativo · {new Date().getFullYear()}
      </footer>
    </div>
  );
}