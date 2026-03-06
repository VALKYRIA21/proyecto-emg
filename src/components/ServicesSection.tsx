import React, { useState } from "react";
// @ts-ignore
import "../css/services.css";
import { servicesDataENG } from "../data/servicesEMG";
import { servicesDataDEV } from "../data/servicesDEV";
import { servicesDataRefrigeration } from "../data/servicesRefrigeration";
import { ServiceCardComponent } from "./ServiceCardComponent";
import { ModalStepperService } from "./ModalStepperService";

export const ServicesSection = () => {
  const [activeCategory, setActiveCategory] = useState("EMG");
  const [selectedService, setSelectedService] = useState(null);

  const categories = [
    { id: "EMG", label: "Electricidad", data: servicesDataENG },
    { id: "DEV", label: "Desarrollo", data: servicesDataDEV },
    { id: "REF", label: "Refrigeración", data: servicesDataRefrigeration },
  ];

  const currentServices =
    categories.find((cat) => cat.id === activeCategory)?.data || [];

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
        <div className="section-title-wrapper left reveal">
          <h2 className="section-title text-gray">Servicios</h2>
          <div className="title-line dark-line"></div>
        </div>

        <div className="category-slider-container">
          <div className="category-slider">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="services-container reveal">
          <div className={`services-grid ${activeCategory}`}>
            {currentServices.map((service) => (
              <ServiceCardComponent
                key={`${activeCategory}-${service.id}`}
                service={service}
                onClick={handleServiceClick}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedService && (
        <ModalStepperService
          service={selectedService}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};
