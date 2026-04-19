import { EstadisticasInforme } from "../components/EstadisticasInforme";

export function Informe() {
  return (
    <div className="section-page">
      <div style={{ marginBottom: "3rem" }}>
        <span className="tag">Datos · Estadísticas · Análisis</span>
        <h1 className="section-title">Informe Estratégico</h1>
        <p className="section-subtitle">
          Datos clave sobre el flujo energético, los países involucrados y los incidentes
          que hacen del Estrecho de Ormuz el punto más crítico del comercio global.
        </p>
      </div>
      <EstadisticasInforme />
    </div>
  );
}