import React, { useState } from "react";
import Services from "../interfaces/servicesInterface";
import "../css/services.css"; // Asegúrate de importar el css

interface ModalStepperProps {
  service: Services;
  onClose: () => void;
}

export const ModalStepperService = ({
  service,
  onClose,
}: ModalStepperProps) => {
  const [step, setStep] = useState<number>(1);

  // Estados para el formulario de cotización (Paso 2)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    detalles: "",
  });

  const handleNextStep = () => setStep(2);
  const handlePrevStep = () => setStep(1);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes manejar el envío del formulario (API, email, etc.)
    console.log("Datos de cotización a enviar:", {
      service: service.name,
      ...formData,
    });
    alert(
      "¡Cotización enviada exitosamente! Nos pondremos en contacto pronto.",
    );
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-content stepper-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
        >
          &times;
        </button>

        {/* Cabecera del Modal */}
        <h2 className="modal-title">{service.name}</h2>

        {/* Indicador de Pasos (Stepper) */}
        <div className="stepper-indicator">
          <div className={`step ${step >= 1 ? "active" : ""}`}>1. Detalles</div>
          <div className={`step-line ${step === 2 ? "active" : ""}`}></div>
          <div className={`step ${step >= 2 ? "active" : ""}`}>
            2. Cotización
          </div>
        </div>

        {/* CONTENIDO DEL PASO 1: Descripción */}
        {step === 1 && (
          <div className="stepper-step step-1 fade-in">
            <div className="step-info">
              <p className="service-detailed-desc">
                {service.detailedDescription || service.description}
              </p>
            </div>
            <div className="stepper-actions flex-end">
              <button
                className="btn-primary"
                onClick={handleNextStep}
              >
                Calcular presupuesto
              </button>
            </div>
          </div>
        )}

        {/* CONTENIDO DEL PASO 2: Formulario */}
        {step === 2 && (
          <div className="stepper-step step-2 fade-in">
            <form
              onSubmit={handleSubmit}
              className="quote-form"
            >
              <div className="form-group">
                <label>Nombre completo:</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Ej. Juan Pérez"
                />
              </div>
              <div className="form-group">
                <label>Correo Electrónico:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Ej. juan@correo.com"
                />
              </div>
              <div className="form-group">
                <label>Teléfono:</label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                  placeholder="Ej. +1 234 567 890"
                />
              </div>
              <div className="form-group">
                <label>Detalles adicionales para la cotización:</label>
                <textarea
                  name="detalles"
                  value={formData.detalles}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Describe brevemente tus requerimientos..."
                ></textarea>
              </div>

              <div className="stepper-actions space-between">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handlePrevStep}
                >
                  Volver a detalles
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Enviar solicitud
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
