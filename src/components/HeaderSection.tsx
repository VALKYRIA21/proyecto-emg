import React from "react";

// Styles
import "../css/header.css";

export const HeaderSection = () => {
  return (
    <>
      <header className="master-header">
        <nav className="navbar">
          <div className="logo-container">
            <img
              src={require("../assets/img/logo.png")}
              alt="logo"
              className="logo"
            />
          </div>

          <ul>
            <li>
              <a href="/">EMPRESA</a>
            </li>
            <li>
              <a href="/">SERVICIOS</a>
            </li>
            <li>
              <a href="/">CONTACTO</a>
            </li>
            <li>
              <a href="/">DÓNDE ESTAMOS?</a>
            </li>
          </ul>
          <a
            href="/"
            className="boton-cotizar"
          >
            COTIZA TU PROYECTO
          </a>
        </nav>
        <div className="section-titulo-parrafo">
          <h1>PROYECTOS EMG</h1>
          <h4>
            Desde 1980 brindado soluciones a <br /> sus problemas eléctricos.
          </h4>
          <a
            href="/"
            className="servicios-link"
          >
            CONOCE NUESTROS SERVICIOS
          </a>
        </div>
        <div className="container-foco">
          <img
            src={require("../assets/img/mano-foco-imagen.png")}
            alt="manoFoco"
            className="mano-foco"
          />
        </div>
      </header>
      <>Fernando Berrio Dev 2024</>
    </>
  );
};
