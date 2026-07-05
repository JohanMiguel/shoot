import { useEffect, useState } from "react";
import "./Ritual.css";

const states = ["Scanning.", "Thinking.", "Crafting."];

export default function Ritual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % states.length);
        setIsVisible(true);
      }, 400);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="ritual" aria-label="El ritual de espera">
      <div className="ritual__inner">
        <p className="ritual__label">El ritual de espera</p>
        <p
          className={`ritual__state ${isVisible ? "ritual__state--visible" : ""}`}
          aria-live="polite"
        >
          {states[activeIndex]}
        </p>
        <p className="ritual__sub">
          No es un spinner de carga. Es narrativa editorial.
        </p>
        <div className="ritual__dots" aria-hidden="true">
          {states.map((_, i) => (
            <span
              key={i}
              className={`ritual__dot ${i === activeIndex ? "ritual__dot--active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
