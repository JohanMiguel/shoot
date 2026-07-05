import "./Protagonist.css";

const beforeItems = [
  "Briefs en PDF dispersos",
  "Referencias en WhatsApp",
  "Pruebas de outfit el mismo día de la sesión",
  "Siluetas que no encajaban con las prendas elegidas",
  "Paletas de color decididas a ojo, bajo presión",
];

const afterItems = [
  "Análisis de silueta y paleta antes del rodaje",
  "Dossier visual generado por IA",
  "Asistente en tiempo real durante la sesión",
  "Avatar digital con medidas reales",
  "Catálogo editorial curado pre-sesión",
];

export default function Protagonist() {
  return (
    <section className="protagonist">
      <div className="container">
        <p className="section-label">El protagonista</p>
        <h2 className="section-title">Conoce a Elena</h2>
        <p className="section-subtitle">
          Directora creativa de una marca de moda contemporánea. Tiene una
          colección lista, un set reservado para el viernes y un equipo
          completo. Lo que no tiene es tiempo para improvisar.
        </p>

        <div className="protagonist__compare">
          <div className="protagonist__column protagonist__column--before">
            <h3 className="protagonist__column-title">Antes de Shoot AI</h3>
            <ul className="protagonist__list">
              {beforeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="protagonist__divider" aria-hidden="true">
            <span>→</span>
          </div>
          <div className="protagonist__column protagonist__column--after">
            <h3 className="protagonist__column-title">Con Shoot AI</h3>
            <ul className="protagonist__list">
              {afterItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
