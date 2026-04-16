import React, { useState } from "react";
import featuresData from "../../data/sections/features.json";

const Services = ({ style, lines }) => {
  const [hovered, setHovered] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (id, event) => {
    setHovered(id);
    setCursorPos({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event) => {
    setCursorPos({ x: event.clientX, y: event.clientY });
  };

  const handleMouseLeave = () => {
    setHovered(null);
  };

  return (
    <section
      className={`services bords section-padding bg-gray ${
        style === "4item" ? "lficon" : lines ? "" : "pt-50"
      }`}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="sec-head text-center">
              <h3 className="wow">Los mejores alojamientos en el barrio de Palermo</h3>
            </div>
          </div>
        </div>
        <div className="row">
          {featuresData.slice(0, 8).map((feature, index) => (
            <div
              key={feature.id}
              className="col-lg-3 col-md-6 col-sm-6 wow fadeInLeft item-box-wrapper"
              data-wow-delay={`${index * 0.2}s`}
              onMouseEnter={(e) => handleMouseEnter(feature.id, e)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="item-box-modern">
                <div className="icon-container">
                  <img src={feature.icon} alt={feature.title} />
                </div>
              </div>
              {hovered === feature.id && (
                <span
                  className="service-title"
                  style={{
                    top: cursorPos.y + 10 + "px",
                    left: cursorPos.x + 10 + "px",
                  }}
                >
                  {feature.title}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="text-center pt-50 info-services">
          <h4 className="wow fadeIn" data-wow-delay=".5s">
            Todos nuestros alojamientos incluyen
          </h4>
          <h6 className="fw-300 mb-5 mt-10">
            Ropa de cama, sábanas, toallas, mantas,
          </h6>
          <h6 className="fw-300">almohadas y secador de pelo.</h6>
        </div>
      </div>
      {lines ? (
        <>
          <div className="line top left"></div>
          <div className="line bottom right"></div>
        </>
      ) : null}
    </section>
  );
};

export default Services;
