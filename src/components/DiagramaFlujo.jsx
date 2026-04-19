const FLUJO_PASOS = [
  { num: "01", title: "Producción", desc: "Pozos petroleros en Arabia Saudita, EAU, Iraq, Kuwait e Irán", icon: "🏭" },
  { num: "02", title: "Transporte Interno", desc: "Oleoductos llevan el crudo a puertos del Golfo Pérsico", icon: "🔧" },
  { num: "03", title: "Carga en Puerto", desc: "Superpetroleros (VLCC) se cargan en terminales portuarias", icon: "⚓" },
  { num: "04", title: "Tránsito por Ormuz", desc: "Los buques navegan por los carriles designados de 3km de ancho", icon: "🌊" },
  { num: "05", title: "Mar Arábigo", desc: "Salida al océano Índico hacia destinos en Asia, Europa y América", icon: "🗺️" },
  { num: "06", title: "Destinos Globales", desc: "China, India, Japón, Corea del Sur y Europa reciben el 76% del volumen", icon: "🌍" },
];

export function DiagramaFlujo() {
  return (
    <div>
      <h2 style={{ color: "var(--text)", fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem" }}>
        🚢 Diagrama de Flujo del Transporte Marítimo
      </h2>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "1.5rem", lineHeight: 1.7 }}>
        Así viaja el petróleo desde los pozos hasta los mercados globales, pasando por el estrecho.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {FLUJO_PASOS.map((paso, i) => (
          <div key={i} style={{ display: "flex", gap: 0, alignItems: "stretch" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 48, flexShrink: 0 }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: i === 3 ? "var(--blue)" : "var(--surface2)",
                border:' 2px solid ${i === 3 ? "var(--blue-light)" : "var(--border)"}',
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.2rem", flexShrink: 0, zIndex: 1,
              }}>
                {paso.icon}
              </div>
              {i < FLUJO_PASOS.length - 1 && (
                <div style={{ width: 2, flex: 1, background: "var(--border)", minHeight: 32 }} />
              )}
            </div>
            <div style={{
              flex: 1, padding: "0.75rem 1rem 1.5rem",
              background: i === 3 ? "rgba(26,107,204,0.08)" : "transparent",
              borderRadius: i === 3 ? 12 : 0,
              border: i === 3 ? "1px solid var(--border)" : "none",
              marginBottom: i === 3 ? "0.5rem" : 0,
            }}>
              <div style={{ fontSize: "0.7rem", color: "var(--blue-light)", fontWeight: 700, letterSpacing: 2, marginBottom: 2 }}>
                PASO {paso.num}
              </div>
              <h3 style={{ color: "var(--text)", fontSize: "1rem", fontWeight: 700, marginBottom: 4 }}>{paso.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>{paso.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
