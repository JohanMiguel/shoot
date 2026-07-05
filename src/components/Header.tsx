import "./Header.css";

const navLinks = [
  { href: "#manifiesto", label: "Manifiesto" },
  { href: "#modulos", label: "Módulos" },
  { href: "#transformacion", label: "Transformación" },
  { href: "#vision", label: "Visión" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner container">
        <a href="#" className="header__logo" aria-label="Shoot AI — Inicio">
          SHOOT<span className="header__logo-accent">AI</span>
        </a>
        <nav className="header__nav" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="header__link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
