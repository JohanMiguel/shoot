import "./Vision.css";

const roadmap = [
  "Backend de IA conectado — análisis real de imágenes, escaneo 3D, WebSocket en Live-Shoot",
  "Integración con cámara profesional — no solo webcam, sino feeds de estudio",
  "Catálogo de marca conectado — links de Outfit Styling apuntando al inventario real",
  "Historial de sesiones — cada shoot genera un dossier descargable",
  "Colaboración en equipo — estilista, fotógrafo y directora creativa en la misma sesión digital",
];

export default function Vision() {
  return (
    <section id="vision" className="vision">
      <div className="container vision__grid">
        <div className="vision__main">
          <p className="section-label">La visión</p>
          <h2 className="section-title">Roadmap narrativo</h2>
          <p className="vision__promise">
            Por primera vez, puedes previsualizar la colección completa sobre
            cuerpos reales antes del primer día de rodaje.
          </p>
        </div>
        <div className="vision__roadmap">
          <ul className="vision__list">
            {roadmap.map((item, index) => (
              <li key={item}>
                <span className="vision__step">{String(index + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container">
        <div className="vision__pitch">
          <p className="vision__pitch-label">Elevator pitch · 30 segundos</p>
          <p className="vision__pitch-text">
            Shoot AI es la plataforma de producción editorial asistida por
            inteligencia artificial. Cuatro módulos — Pre-Shoot, Live-Shoot,
            Model Simulator y Outfit Styling — cubren todo el ciclo de una sesión
            de moda: desde el análisis de silueta y paleta de color antes del
            rodaje, hasta la asistencia en tiempo real durante la sesión y la
            previsualización de prendas sobre avatares digitales con medidas
            reales.
          </p>
        </div>
      </div>
    </section>
  );
}
