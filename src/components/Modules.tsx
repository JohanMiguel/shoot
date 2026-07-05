import "./Modules.css";

const modules = [
  {
    id: "pre-shoot",
    number: "01",
    title: "Pre-Shoot",
    tagline: "Antes de disparar, ya sabemos qué disparar.",
    description:
      "Contexto creativo, referencias editoriales y análisis de silueta. Compatibilidad de prenda, paleta de color curada y recomendaciones con justificación editorial.",
    features: [
      "Análisis de silueta con % de match",
      "Recomendación de prendas",
      "Paleta de color sugerida",
      "Dossier visual generado",
    ],
    accent: "Scanning → Thinking → Crafting",
  },
  {
    id: "live-shoot",
    number: "02",
    title: "Live-Shoot",
    tagline: "La sesión, en tiempo real, con un director invisible.",
    description:
      "Cámara en vivo ocupando el 75% del viewport. Asistente IA analizando encuadre, iluminación y pose sin interrumpir el flujo creativo.",
    features: [
      "Feed de cámara en tiempo real",
      "Asistente Shoot AI contextual",
      "Indicador EN VIVO",
      "Hub operativo de la sesión",
    ],
    accent: "Analizando encuadre…",
  },
  {
    id: "model-simulator",
    number: "03",
    title: "Model Simulator",
    tagline: "Tu cuerpo, digitalizado. Tus prendas, probadas.",
    description:
      "Escaneo 3D o medidas reales. Avatar editorial en set virtual con rotación 360°. Cero prendas mal elegidas el día del rodaje.",
    features: [
      "Escaneo OBJ, GLB, GLTF o foto",
      "Avatar con medidas reales",
      "Previsualización 360°",
      "Catálogo de prendas por categoría",
    ],
    accent: "Reloj de arena · 87% match",
  },
  {
    id: "outfit-styling",
    number: "04",
    title: "Outfit Styling",
    tagline: "Looks curados, listos para la sesión.",
    description:
      "Catálogo editorial de la sesión. Tres looks recomendados con criterio editorial, adaptados a la silueta detectada y al contexto creativo.",
    features: [
      "Grid tipo e-commerce de lujo",
      "Looks con piezas desglosadas",
      "Styling con criterio editorial",
      "Links directos a inventario",
    ],
    accent: "Look 01 · Look 02 · Look 03",
  },
];

export default function Modules() {
  return (
    <section id="modulos" className="modules">
      <div className="container">
        <p className="section-label">Cuatro módulos</p>
        <h2 className="section-title">Un ecosistema editorial completo</h2>
        <p className="section-subtitle">
          Desde la pantalla de su laptop, Elena cubre todo el ciclo
          pre-producción → producción → styling.
        </p>

        <div className="modules__grid">
          {modules.map((mod, index) => (
            <article
              key={mod.id}
              id={mod.id}
              className="module-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="module-card__header">
                <span className="module-card__number">{mod.number}</span>
                <span className="module-card__accent">{mod.accent}</span>
              </div>
              <h3 className="module-card__title">{mod.title}</h3>
              <p className="module-card__tagline">{mod.tagline}</p>
              <p className="module-card__desc">{mod.description}</p>
              <ul className="module-card__features">
                {mod.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
