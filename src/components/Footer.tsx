import "./Footer.css";

const taglines = [
  "Tu próxima sesión empieza aquí.",
  "Decide antes de disparar.",
  "Moda editorial, potenciada por IA.",
  "Scanning. Thinking. Crafting.",
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__logo">
            SHOOT<span className="footer__logo-accent">AI</span>
          </p>
          <p className="footer__tagline-main">Moda con precisión real</p>
        </div>

        <div className="footer__taglines">
          {taglines.map((tagline) => (
            <p key={tagline} className="footer__tagline">
              {tagline}
            </p>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© 2026 Shoot AI. Presentación editorial.</p>
          <a href="#manifiesto" className="footer__back">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
