import { useState } from "react";
import "./Hero.css";

const paths = [
  {
    id: "pre-shoot",
    title: "Pre-Shoot",
    subtitle: "El antes",
    description: "Planificación, análisis, curaduría.",
    gradient: "linear-gradient(135deg, #1a1510 0%, #0a0a0a 100%)",
    videoUrl:
      "https://videos.pexels.com/video-files/7678714/7678714-uhd_2560_1440_25fps.mp4",
    align: "left" as const,
  },
  {
    id: "live-shoot",
    title: "Live-Shoot",
    subtitle: "El durante",
    description: "Cámara en vivo, asistente de IA en tiempo real.",
    gradient: "linear-gradient(135deg, #151010 0%, #0a0a0a 100%)",
    videoUrl:
      "https://videos.pexels.com/video-files/7678709/7678709-uhd_2560_1440_25fps.mp4",
    align: "right" as const,
  },
];

export default function Hero() {
  const [activePath, setActivePath] = useState<string | null>(null);

  return (
    <section className="hero" aria-label="Página de inicio">
      <div className="hero__brand">
        <p className="hero__tagline">Moda con precisión real</p>
        <h1 className="hero__title">
          SHOOT
          <span className="hero__title-accent">AI</span>
        </h1>
        <p className="hero__pitch">Decide antes de disparar.</p>
      </div>

      <div className="hero__split">
        {paths.map((path) => (
          <a
            key={path.id}
            href={`#${path.id}`}
            className={[
              "hero__panel",
              activePath === path.id && "hero__panel--active",
              `hero__panel--${path.align}`,
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ background: path.gradient }}
            onMouseEnter={() => setActivePath(path.id)}
            onMouseLeave={() => setActivePath(null)}
            onFocus={() => setActivePath(path.id)}
            onBlur={() => setActivePath(null)}
          >
            <video
              className="hero__video"
              src={path.videoUrl}
              muted
              loop
              playsInline
              autoPlay={activePath === path.id}
              aria-hidden="true"
            />
            <div className="hero__panel-overlay" />
            <div className="hero__panel-content">
              <span className="hero__panel-label">{path.subtitle}</span>
              <h2 className="hero__panel-title">{path.title}</h2>
              <p className="hero__panel-desc">{path.description}</p>
              <span className="hero__panel-cta">Explorar módulo →</span>
            </div>
          </a>
        ))}
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
