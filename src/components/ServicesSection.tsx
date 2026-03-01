import React, { useState } from "react";
// @ts-ignore
import "../css/services.css";
import { servicesDataENG } from "../data/servicesEMG";
import { ServiceCardComponent } from "./ServiceCardComponent";

export const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState(null);

  const handleServiceClick = (service: any) => {
    setSelectedService(service);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
  };

  return (
    <>
      <div
        className="services-main-wrapper"
        id="services"
      >
        <div className="section-title-wrapper left">
          <h2 className="section-title text-gray">Servicios</h2>
          <div className="title-line dark-line"></div>
        </div>

        <div className="services-container">
          <div className="services-grid">
            {servicesDataENG.map((service) => (
              <ServiceCardComponent
                key={service.id}
                service={service}
                onClick={handleServiceClick}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedService && (
        <div
          className="modal-overlay"
          onClick={handleCloseModal}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={handleCloseModal}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
};
