const CAUSAS = [
  { icon: "🛢️", title: "Dependencia energética global", desc: "El 20% del petróleo mundial y el 25% del GNL pasan por el estrecho. Arabia Saudita, EAU, Kuwait e Iraq dependen de esta ruta para exportar." },
  { icon: "🇮🇷", title: "Tensión Irán-Occidente", desc: "Irán ha amenazado repetidamente con cerrar el estrecho como respuesta a sanciones económicas y presión militar de EE.UU. e Israel." },
  { icon: "⚓", title: "Incidentes navales", desc: "Ataques a buques petroleros, incautaciones de barcos y operaciones de drones han aumentado desde 2019, elevando la tensión regional." },
  { icon: "💰", title: "Impacto económico mundial", desc: "Cualquier cierre o restricción del estrecho dispara el precio global del petróleo y afecta economías de todo el mundo." },
];

export function CausasConflicto() {
  return (
    <div style={{ marginBottom: "2.5rem" }}>
      <h2 style={{ color: "var(--text)", fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem" }}>
        ⚠️ ¿Por qué es un punto de conflicto?
      </h2>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "1.5rem", lineHeight: 1.7 }}>
        El Estrecho de Ormuz es el cuello de botella energético más importante del mundo.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
        {CAUSAS.map((c, i) => (
          <div key={i} className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: "2rem" }}>{c.icon}</span>
            <h3 style={{ color: "var(--text)", fontSize: "1rem", fontWeight: 700 }}>{c.title}</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.7 }}>{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}