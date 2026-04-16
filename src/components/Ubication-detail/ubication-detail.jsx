import React from "react";
import Map from "../Map/Map";

const UbicacionDetail = ({ property }) => {
  const LOCATION = [
    { lat: property?.coordinates[0], lng: property?.coordinates[1] },
  ];

  return (
    <section className="ubicacion-map">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 pb-50 text-center">
            <h3 className="h3-ubicacion">¿Donde vas a estar?</h3>
          </div>
          <div className="col-lg-12">
            <div className="map-container">
              <Map
                markers={LOCATION}
                defaultCenter={property.coordinates}
                zoom={16}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UbicacionDetail;
