import React from "react";

const Highlights = ({ property }) => {
  return (
    <div className="container text-center mt-5">
      <h5>Descripción: </h5>
      <p className="fz-20">{property.description}</p>
      <div className="stars">
        {[...Array(5)].map((_, index) => (
          <span key={index} className="star" style={{ fontSize: "60px" }}>
            ★
          </span>
        ))}
      </div>
    </div>
  );
};

export default Highlights;
