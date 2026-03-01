import React from "react";
// @ts-ignore
import "../css/contact.css";

export const ContactSection = () => {
  return (
    <div
      className="container-contact"
      id="contact"
    >
      <div className="contact-card-wrapper">
        <div className="section-title-wrapper left mb-contact">
          <h2 className="section-title text-white">Contacto</h2>
          <div className="title-line white-line contact-left-line"></div>
        </div>

        <div className="contact-card">
          <div className="contact-image-col">
            <img
              src={require("../assets/img/trabajador-formulario-contacto.jpg")}
              alt="Ingeniero en campo"
            />
          </div>
          <div className="contact-form-col">
            <h3>
              Cuentanos tu problema, nosotros ya
              <br />
              estamos pensando en la solución.
            </h3>
            <form
              className="contact-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Nombre"
                required
              />
              <input
                type="email"
                placeholder="Correo electrónico"
                required
              />
              <textarea
                placeholder="Mensaje"
                rows={3}
                required
              ></textarea>
              <button type="submit">Enviar</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
