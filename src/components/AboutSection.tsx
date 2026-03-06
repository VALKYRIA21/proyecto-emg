import React from "react";
// @ts-ignore
import "../css/about.css";
// Hooks
import { useTheme } from "../hooks/useTheme";

export const AboutSection = () => {
  const { theme } = useTheme();
  return (
    <div
      className="container-about"
      id="about"
    >
      {/* OLA SUPERIOR INVERTIDA */}
      <div className="about-wave-img">
        <img
          src={
            theme === "light"
              ? require("../assets/img/curva-about.png")
              : require("../assets/img/curva-about-black.png")
          }
          alt="Onda decorativa superior"
          className="about-wave-image"
        />
      </div>

      <div className="about-content">
        {/* SECCIÓN: QUIÉNES SOMOS */}
        <div className="section-title-wrapper-about right reveal from-right">
          <div className="title-line-left"></div>
          <h2 className="section-title text-white">Quienes somos?</h2>
        </div>
        <br />
        <div className="about-text-content reveal from-left">
          <p>
            Somos <strong>Proyectos EMG</strong>, tu socio integral en
            soluciones eléctricas. Nos dedicamos a proporcionar servicios
            completos, desde el diseño y la propuesta inicial hasta la ejecución
            de las instalaciones y la entrega final.
          </p>
          <p>
            Estamos comprometidos a superar las expectativas de nuestros
            clientes al proporcionar soluciones eléctricas innovadoras,
            eficientes y seguras. Nos esforzamos por ser líderes en el sector,
            ofreciendo un servicio excepcional que garantice la satisfacción en
            cada proyecto.
          </p>
        </div>

        {/* SECCIÓN: CONTACTO */}
        <div className="section-title-wrapper-about left mt-5 reveal from-left">
          <div className="title-line-right"></div>
          <h2 className="section-title text-white">Contacto</h2>
        </div>

        <div className="contact-card reveal">
          <div className="contact-image-container">
            {/* Asegúrate de tener una imagen similar en tus assets o ajusta la ruta */}
            <img
              src={require("../assets/img/trabajador-formulario-contacto-2.png")}
              alt="Ingeniero eléctrico"
              className="contact-image"
            />
          </div>
          <div className="contact-form-container">
            <h3 className="contact-form-title">
              Cuentanos tu problema, nosotros ya
              <br />
              estamos pensando en la solución.
            </h3>
            <form className="contact-form">
              <input
                type="text"
                placeholder="Nombre"
                className="contact-input"
              />
              <input
                type="email"
                placeholder="Email"
                className="contact-input"
              />
              <textarea
                placeholder="Mensaje"
                className="contact-textarea"
              ></textarea>
              <button
                type="submit"
                className="contact-submit-btn"
              >
                ENVIAR
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
