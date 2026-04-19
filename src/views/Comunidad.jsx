import { Mapa } from "../components/Mapa";
import { CausasConflicto } from "../components/CausasConflicto";
import { DiagramaFlujo } from "../components/DiagramaFlujo";

export function Comunidad() {
  return (
    <div className="section-page">
      <div style={{ marginBottom: "3rem" }}>
        <span className="tag">Geopolítica · Transporte</span>
        <h1 className="section-title">Comunidad & Territorio</h1>
        <p className="section-subtitle">
          Explorá la ubicación del Estrecho de Ormuz, entendé el conflicto que lo rodea
          y seguí el flujo del transporte marítimo más vigilado del mundo.
        </p>
      </div>
      <Mapa />
      <CausasConflicto />
      <DiagramaFlujo />
    </div>
  );
}