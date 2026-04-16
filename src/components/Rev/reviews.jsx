import React, { useState, useEffect } from "react";

const Reviews = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Set initial state
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Clean up event listener on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const reviewsData = [
    { title: "Limpieza", rating: "4,8", icon: "/img/iconos/limpieza.png" },
    { title: "Ubicación", rating: "4,9", icon: "/img/iconos/limpieza.png" },
    { title: "Veracidad", rating: "4,9", icon: "/img/iconos/limpieza.png" },
    { title: "Check-in", rating: "4,9", icon: "/img/iconos/limpieza.png" },
    { title: "Comunicación", rating: "4,8", icon: "/img/iconos/limpieza.png" },
    {
      title: "Precio según calidad",
      rating: "4,8",
      icon: "/img/iconos/limpieza.png",
    },
  ];

  const reviewsToShow = isMobile ? reviewsData.slice(0, 3) : reviewsData;

  return (
    <div
      className="d-flex justify-content-between align-items-center flex-wrap"
      style={{
        borderTop: "1px solid #eee",
        borderBottom: "1px solid #eee",
        padding: "10px 0",
      }}
    >
      {reviewsToShow.map((review, index) => (
        <div
          key={index}
          className="d-flex flex-column align-items-center"
          style={{
            padding: "10px 10px",
            textAlign: "center",
            width: isMobile ? "33.33%" : "auto",
          }}
        >
          <div className="d-flex flex-column text-left">
            <strong>{review.title}</strong>
            <strong>{review.rating}</strong>
          </div>
          <img
            src={review.icon}
            alt={`Icon ${index + 1}`}
            style={{
              width: isMobile ? "70px" : "100px",
              height: isMobile ? "70px" : "100px",
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default Reviews;
