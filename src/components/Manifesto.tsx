import "./Manifesto.css";

export default function Manifesto() {
  return (
    <section id="manifiesto" className="manifesto">
      <div className="container manifesto__grid">
        <div className="manifesto__aside">
          <p className="section-label">El manifiesto</p>
          <h2 className="section-title">
            Diseñamos para el cuerpo real, no para el promedio.
          </h2>
          <div className="divider" />
        </div>
        <div className="manifesto__body">
          <p className="manifesto__lead">
            En la moda editorial, el cuerpo nunca ha sido un promedio. Cada
            sesión es un diálogo entre la forma humana y la prenda:
            proporciones, luz, pose, color, silueta.
          </p>
          <p>
            Durante décadas, ese diálogo ocurría en el set, con prueba y error,
            con horas de styling y con la incertidumbre de no saber cómo
            quedaría el resultado hasta que la cámara disparaba.
          </p>
          <blockquote className="manifesto__quote">
            Shoot AI nace para invertir ese orden. No reemplaza la creatividad
            humana: la anticipa.
          </blockquote>
          <p>
            Es el estudio digital que existe antes del estudio físico — un
            espacio donde la IA analiza, sugiere y previsualiza, para que cuando
            llegue el día del rodaje, cada decisión ya esté tomada con
            intención editorial.
          </p>
        </div>
      </div>
    </section>
  );
}
