import React from "react";
import Map from "../Map/Map";
import { useSelector } from "react-redux";

const Ubicacion = () => {
  const { properties } = useSelector((state) => state.properties);

  const LOCATION = properties?.map((elem) => {
    return {
      img: elem.coverImg,
      link: `/propiedades/${elem._id}`,
      lat: elem.coordinates[0],
      lng: elem.coordinates[1],
      description: (
        <div className="text-center">
          <strong>{elem.name}</strong>
          <br />
          <p>
            {elem.extras.capacity} huéspedes - {elem.extras.bedrooms}{" "}
            habitaciones - {elem.extras.bathroom} baños{" "}
          </p>
        </div>
      ),
    };
  });
  return (
    <section className="ubicacion-map pt-80">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 pb-70">
            <h3 className="h3-ubicacion">La ubicación es clave</h3>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="map-container">
              <Map markers={LOCATION} hideScrollWheelZoom />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ubicacion;
