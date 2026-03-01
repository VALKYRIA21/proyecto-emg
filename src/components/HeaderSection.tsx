import { useState, useEffect } from "react";

// Styles
// @ts-ignore
import "../css/header.css";

export const HeaderSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [focoEncendido, setFocoEncendido] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 && !focoEncendido) {
        setFocoEncendido(true);
        // Se remueve el listener porque solo se necesita una vez
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [focoEncendido]);

  const toggleMenu = () => {
    const next = !isMenuOpen;
    setIsMenuOpen(next);
    document.body.classList.toggle("menu-open", next);
  };

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
  };

  return (
    <>
      <header className="master-header">
        <nav className="navbar">
          <div className="logo-container">
            <img
              src={require("../assets/img/logo.webp")}
              alt="logo"
              className="logo"
            />
          </div>

          <button
            className={`hamburger-menu ${isMenuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label="Abrir menú"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            <li>
              <a
                href="#about"
                onClick={closeMenu}
              >
                EMPRESA
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={closeMenu}
              >
                SERVICIOS
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={closeMenu}
              >
                CONTACTO
              </a>
            </li>
            <li className="mobile-cotizar">
              <a
                href="#services"
                className="boton-cotizar mobile"
                onClick={closeMenu}
              >
                COTIZA TU PROYECTO
              </a>
            </li>
          </ul>

          <a
            href="/"
            className="boton-cotizar desktop"
          >
            COTIZA TU PROYECTO
          </a>
        </nav>

        <div className="section-titulo-parrafo">
          <h1>PROYECTOS EMG</h1>
          <h4>
            Desde 1980 brindado soluciones a <br className="desktop-br" /> sus
            problemas eléctricos.
          </h4>
          <a
            href="#services"
            className="servicios-link"
          >
            CONOCE NUESTROS SERVICIOS
          </a>
        </div>

        <div
          className={`container-foco ${focoEncendido ? "foco-encendido" : ""}`}
        >
          <img
            src={require("../assets/img/mano-foco-imagen.webp")}
            alt="manoFoco"
            className="mano-foco"
          />
        </div>

        {/* WAVE DIVIDER CON IMAGEN */}
        <div className="wave-divider-img">
          <img
            src={require("../assets/img/curva-header.png")}
            alt="Onda decorativa"
            className="wave-image"
          />
        </div>
      </header>
    </>
  );
};
