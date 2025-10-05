// ServiceCard.tsx
// @ts-ignore
import "../css/services.css";

interface ServiceCardProps {
  service: {
    id: number;
    name: string;
    description: string;
    image: string;
  };
  onClick: (service: any) => void;
}

export const ServiceCardComponent = ({
  service,
  onClick,
}: ServiceCardProps) => {
  return (
    <div className="service-card">
      <div className="card-content">
        <div className="card-image-container">
          <div className="card-image">
            {service.image ? (
              <img
                src={service.image}
                alt={service.name}
              />
            ) : (
              <div className="image-placeholder">IMG</div>
            )}
          </div>
        </div>

        <div className="card-info">
          <h3 className="service-name">{service.name}</h3>
        </div>

        <button
          className="card-plus-btn"
          onClick={() => onClick(service)}
        >
          +
        </button>
      </div>
    </div>
  );
};
