import "./Transformation.css";

const rows = [
  {
    before: "Styling improvisado en el set",
    after: "Pre-shoot con análisis de silueta y paleta",
  },
  {
    before: "Cámara sin feedback en tiempo real",
    after: "Asistente IA analizando encuadre y pose",
  },
  {
    before: "Prendas probadas sobre cuerpo genérico",
    after: "Avatar digital con medidas reales",
  },
  {
    before: "Looks definidos el día del rodaje",
    after: "Catálogo editorial curado antes de la sesión",
  },
  {
    before: "Briefs dispersos",
    after: "Un solo ecosistema, cuatro módulos",
  },
];

export default function Transformation() {
  return (
    <section id="transformacion" className="transformation">
      <div className="container">
        <p className="section-label">El arco de transformación</p>
        <h2 className="section-title">Elena ya no produce moda a ciegas.</h2>
        <p className="section-subtitle">Produce con visión.</p>

        <div className="transformation__table" role="table" aria-label="Comparativa antes y después">
          <div className="transformation__head" role="row">
            <span role="columnheader">Antes</span>
            <span className="sr-only" role="columnheader">
              Transformación
            </span>
            <span role="columnheader">Después</span>
          </div>
          {rows.map((row) => (
            <div key={row.before} className="transformation__row" role="row">
              <span className="transformation__cell transformation__cell--before" role="cell">
                {row.before}
              </span>
              <span className="transformation__arrow" aria-hidden="true">
                →
              </span>
              <span className="transformation__cell transformation__cell--after" role="cell">
                {row.after}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
