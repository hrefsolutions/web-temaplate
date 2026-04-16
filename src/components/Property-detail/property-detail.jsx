import React from "react";
import Reviews from "../Rev/reviews";
import Highlights from "../Highlights/highlights";
import ServiceAndBooking from "../ServiceAndBooking/service-and-booking";
import ImageCarouselWithTitle from "../ImageCarouselWithTitle/image-with-title";

const PropertyDetail = ({ property }) => {
  const [currentImage, setCurrentImage] = React.useState("");

  React.useEffect(() => {
    setCurrentImage(property.coverImg);
  }, [property?.img]);

  const availableDetails = [
    {
      id: 1,
      name: "Smart TV",
      icon: "/img/iconos/smarttv.png",
      key: "smartTV",
    },
    { id: 2, name: "Wifi", icon: "/img/iconos/wifi.png", key: "wifi" },
    { id: 3, name: "Garage", icon: "/img/iconos/garage.png", key: "garage" },
    {
      id: 4,
      name: "Aire acondicionado",
      icon: "/img/iconos/climatizacion.png",
      key: "airConditioning",
    },
    {
      id: 5,
      name: "Lavarropas y Secarropas",
      icon: "/img/iconos/lavarropas.png",
      key: "laundry",
    },
    {
      id: 6,
      name: "Seguridad",
      icon: "/img/iconos/seguridad.png",
      key: "security",
    },
    {
      id: 8,
      name: "Ascensor",
      icon: "/img/iconos/ascensor.png",
      key: "elevator",
    },
    { id: 10, name: "Pileta", icon: "/img/iconos/piscina.png", key: "pileta" },
  ];

  const details = availableDetails.filter((detail) => {
    const serviceValue = property.extras.services[detail.key];
    return serviceValue !== undefined && serviceValue !== false;
  });

  const [hovered, setHovered] = React.useState(null);
  const [cursorPos, setCursorPos] = React.useState({ x: 0, y: 0 });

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
    <section className="section-padding pb-0">
      <div className="container my-5">
        <div className="row justify-content-center">
          <ImageCarouselWithTitle
            currentImage={currentImage}
            setCurrentImage={setCurrentImage}
            property={property}
          />
        </div>
        <hr />

        <ServiceAndBooking
          details={details}
          hovered={hovered}
          handleMouseEnter={handleMouseEnter}
          handleMouseMove={handleMouseMove}
          handleMouseLeave={handleMouseLeave}
          cursorPos={cursorPos}
          property={property}
        />
        <Highlights property={property} />
        <Reviews />
      </div>
    </section>
  );
};

export default PropertyDetail;
