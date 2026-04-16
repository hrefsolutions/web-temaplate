import React from "react";
import ReserveProperty from "./reserve-property";

const ServiceAndBooking = ({
  details,
  hovered,
  handleMouseEnter,
  handleMouseMove,
  handleMouseLeave,
  property,
}) => {
  const allDetails = [
    ...details,

    property?.extras.garage
      ? {
          id: 9,
          name: "Garage",
          icon: "/img/iconos/garage.png",
        }
      : null,
  ];

  return (
    <div className="row mt-4 pt-30 pb-50 ">
      <div className="col-md-6 mt-10 servicesIcons">
        <div className="d-flex flex-wrap justify-content-center">
          {allDetails
            .filter((f) => f !== null)
            .map((feature) => (
              <div
                key={feature.id}
                className="col-6 col-lg-6 wow fadeInLeft item-box-wrapper"
                onMouseEnter={(e) => handleMouseEnter(feature.id, e)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100px",
                  marginBottom: "20px",
                  position: "relative",
                }}
              >
                <div className="item-box-modern">
                  <div className="icon-container-detail">
                    <img src={feature.icon} alt={feature.name} />
                  </div>
                </div>
                {hovered === feature.id && (
                  <span
                    className="service-title"
                    style={{
                      position: "absolute",
                      top: "80px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      backgroundColor: "#000",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                      color: "#fff",
                    }}
                  >
                    {feature.name}
                  </span>
                )}
              </div>
            ))}
        </div>
      </div>
      <ReserveProperty property={property} />
    </div>
  );
};

export default ServiceAndBooking;
