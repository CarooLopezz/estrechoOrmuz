import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const MARKERS = [
  { pos: [26.5, 56.5], label: "Estrecho de Ormuz", desc: "Paso estratégico de 33km de ancho mínimo entre Irán y Omán." },
  { pos: [24.0, 54.5], label: "Abu Dhabi (EAU)", desc: "Principal exportador de petróleo del Golfo Pérsico." },
  { pos: [26.2, 50.6], label: "Manama (Bahréin)", desc: "Sede de la Quinta Flota de la Marina de EE.UU." },
  { pos: [29.3, 47.9], label: "Kuwait City", desc: "Importante productor de petróleo de la región." },
  { pos: [23.6, 58.6], label: "Mascate (Omán)", desc: "Omán controla la costa sur del estrecho." },
  { pos: [28.0, 56.3], label: "Bandar Abbas (Irán)", desc: "Principal puerto militar iraní en el estrecho." },
];

const ROUTE_ENTRADA = [
  [22.0, 59.5], [24.5, 57.5], [26.0, 56.8], [26.5, 56.5],
  [26.8, 55.8], [27.0, 55.0], [26.5, 53.0], [26.0, 51.0],
];

const ROUTE_SALIDA = [
  [26.0, 51.0], [25.5, 53.5], [26.2, 55.5], [26.5, 56.5],
  [26.8, 57.2], [25.0, 58.5], [22.5, 60.0],
];

export function Mapa() {
  return (
    <div className="card" style={{ marginBottom: "2.5rem", padding: 0, overflow: "hidden" }}>
      <div style={{ padding: "1.5rem 1.5rem 0" }}>
        <h2 style={{ color: "var(--text)", fontSize: "1.2rem", fontWeight: 700, marginBottom: 4 }}>
          🗺️ Ubicación del Estrecho
        </h2>
        <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginBottom: "1rem" }}>
          Entre Irán al norte y Omán al sur. Las líneas muestran las rutas de entrada y salida de los tanqueros.
        </p>
      </div>
      <MapContainer center={[26.0, 55.0]} zoom={6} style={{ height: 450, width: "100%" }} scrollWheelZoom={false}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='© OpenStreetMap contributors' />
        {MARKERS.map((m, i) => (
          <Marker key={i} position={m.pos}>
            <Popup><strong>{m.label}</strong><br />{m.desc}</Popup>
          </Marker>
        ))}
        <Polyline positions={ROUTE_ENTRADA} color="#4d9ef7" weight={3} opacity={0.8} dashArray="8,4" />
        <Polyline positions={ROUTE_SALIDA} color="#d4a843" weight={3} opacity={0.8} dashArray="8,4" />
      </MapContainer>
      <div style={{ display: "flex", gap: "1.5rem", padding: "1rem 1.5rem", borderTop: "1px solid var(--border)" }}>
        <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
          <span style={{ color: "#4d9ef7", fontWeight: 700 }}>── </span>Ruta de entrada
        </span>
        <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
          <span style={{ color: "#d4a843", fontWeight: 700 }}>── </span>Ruta de salida
        </span>
      </div>
    </div>
  );
}