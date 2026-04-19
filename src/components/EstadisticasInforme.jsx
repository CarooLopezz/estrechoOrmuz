const STATS = [
  { label: "Petróleo mundial que transita", value: "20%", icon: "🛢️", color: "#d4a843" },
  { label: "GNL mundial que transita", value: "25%", icon: "⚡", color: "#4d9ef7" },
  { label: "Ancho mínimo del estrecho", value: "33km", icon: "📏", color: "#52c97a" },
  { label: "Buques por día (promedio)", value: "21", icon: "🚢", color: "#e05252" },
  { label: "Barriles por día (millones)", value: "21M", icon: "📊", color: "#d4a843" },
  { label: "Países productores dependientes", value: "7", icon: "🌍", color: "#4d9ef7" },
];

const EXPORTADORES = [
  { pais: "Arabia Saudita", porcentaje: 35, color: "#d4a843" },
  { pais: "Iraq", porcentaje: 22, color: "#e08c43" },
  { pais: "EAU", porcentaje: 18, color: "#4d9ef7" },
  { pais: "Kuwait", porcentaje: 12, color: "#52c97a" },
  { pais: "Irán", porcentaje: 8, color: "#e05252" },
  { pais: "Qatar", porcentaje: 5, color: "#a070e0" },
];

const IMPORTADORES = [
  { pais: "China", porcentaje: 32, color: "#e05252" },
  { pais: "India", porcentaje: 18, color: "#d4a843" },
  { pais: "Japón", porcentaje: 14, color: "#4d9ef7" },
  { pais: "Corea del Sur", porcentaje: 12, color: "#52c97a" },
  { pais: "Europa", porcentaje: 14, color: "#a070e0" },
  { pais: "Otros", porcentaje: 10, color: "#7a8fab" },
];

const INCIDENTES = [
  { year: "1980-88", title: "Guerra del Tanquero", desc: "Durante la guerra Irán-Iraq, ambos países atacaron buques petroleros en el Golfo.", severity: "alto" },
  { year: "2019", title: "Ataques a buques japoneses", desc: "Dos buques petroleros fueron atacados cerca del estrecho. EE.UU. culpó a Irán.", severity: "alto" },
  { year: "2021", title: "Secuestro del Asphalt Princess", desc: "Irán capturó brevemente un buque asfalto en el Mar de Omán.", severity: "medio" },
  { year: "2023", title: "Tensión por sanciones", desc: "Irán intensificó la incautación de buques vinculados a países con sanciones.", severity: "alto" },
  { year: "2024", title: "Ataques Houthis en Mar Rojo", desc: "Los Houthis de Yemen atacaron buques comerciales, desviando tráfico hacia Ormuz.", severity: "alto" },
];

function BarChart({ data }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.map((item, i) => (
        <div key={i}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ color: "var(--text)", fontSize: "0.875rem", fontWeight: 600 }}>{item.pais}</span>
            <span style={{ color: item.color, fontSize: "0.875rem", fontWeight: 700 }}>{item.porcentaje}%</span>
          </div>
          <div style={{ height: 8, background: "var(--surface2)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: '${item.porcentaje}%', background: item.color, borderRadius: 4 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EstadisticasInforme() {
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
        {STATS.map((s, i) => (
          <div key={i} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: "2rem", fontWeight: 900, color: s.color, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 4, lineHeight: 1.4 }}>{s.label}</div>
          </div>
        ))}
      </div>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "2.5rem" }}>
        <div className="card">
          <h3 style={{ color: "var(--text)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1.5rem" }}>🛢️ Exportadores</h3>
          <BarChart data={EXPORTADORES} />
        </div>
        <div className="card">
          <h3 style={{ color: "var(--text)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1.5rem" }}>🌍 Importadores</h3>
          <BarChart data={IMPORTADORES} />
        </div>
      </div>

      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <h3 style={{ color: "var(--text)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1.5rem" }}>⚠️ Incidentes Clave</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {INCIDENTES.map((inc, i) => (
            <div key={i} style={{
              display: "flex", gap: "1rem", alignItems: "flex-start", padding: "1rem", borderRadius: 10,
              background: inc.severity === "alto" ? "rgba(224,82,82,0.06)" : "rgba(74,158,247,0.06)",
              border: '1px solid ${inc.severity === "alto" ? "rgba(224,82,82,0.2)" : "rgba(74,158,247,0.15)"}',
            }}>
              <div style={{
                flexShrink: 0, padding: "0.25rem 0.6rem", borderRadius: 6,
                fontSize: "0.75rem", fontWeight: 700, fontFamily: "monospace", whiteSpace: "nowrap",
                background: inc.severity === "alto" ? "rgba(224,82,82,0.15)" : "rgba(74,158,247,0.15)",
                color: inc.severity === "alto" ? "#e05252" : "#4d9ef7",
              }}>
                {inc.year}
              </div>
              <div>
                <h4 style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: 700, marginBottom: 4 }}>{inc.title}</h4>
                <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>{inc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ borderColor: "rgba(212,168,67,0.3)", background: "rgba(212,168,67,0.05)" }}>
        <h3 style={{ color: "var(--gold)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>📋 Conclusión</h3>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.8 }}>
          El Estrecho de Ormuz es irreemplazable en el corto plazo. Aunque existen alternativas
          como el oleoducto Petroline en Arabia Saudita o el de Habshan-Fujairah en EAU, su capacidad
          combinada no alcanza para sustituir el volumen que transita por el estrecho.
        </p>
      </div>
    </>
  );
}