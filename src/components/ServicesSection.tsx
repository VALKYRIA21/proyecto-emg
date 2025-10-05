// @ts-ignore
import "../css/services.css";
import { servicesDataENG } from "../data/servicesEMG";
import { servicesDataDEV } from "../data/servicesDEV";
import { servicesDataRefrigeration } from "../data/servicesRefrigeration";
import { ServiceCardComponent } from "./ServiceCardComponent";
import { useState } from "react";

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
      <div className="titulo-servicios">
        <p>Servicios</p>
      </div>
      <u className="servicios-titulo-link"></u>

      <div className="services-container">
        {/* Sección de Servicios Eléctricos */}
        <div className="service-category">
          <h2 className="category-title">Servicios Eléctricos</h2>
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

        {/* Sección de Desarrollo */}
        <div className="service-category">
          <h2 className="category-title">Desarrollo</h2>
          <div className="services-grid">
            {servicesDataDEV.map((service) => (
              <ServiceCardComponent
                key={service.id}
                service={service}
                onClick={handleServiceClick}
              />
            ))}
          </div>
        </div>

        {/* Sección de Refrigeración */}
        <div className="service-category">
          <h2 className="category-title">Refrigeración</h2>
          <div className="services-grid">
            {servicesDataRefrigeration.map((service) => (
              <ServiceCardComponent
                key={service.id}
                service={service}
                onClick={handleServiceClick}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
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
            {/* <h2>{selectedService.name}</h2> */}
          </div>
        </div>
      )}
    </>
  );
};
